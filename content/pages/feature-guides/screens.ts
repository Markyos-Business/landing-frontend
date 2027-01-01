import type { Translate } from "../localize";
import type { FeatureScreen } from "../types";

function screen(name: string, width: number, height: number, alt: string): FeatureScreen {
  return { name, width, height, alt };
}

export const makeScreens = (t: Translate) => ({
  "analysis-contradiction": screen(
    "analysis-contradiction",
    964,
    480,
    t(
      "تعارض محتمل بين السرعة صباحاً والجلوس الطويل مساءً",
      "Potential conflict between fast mornings and long evening visits",
    ),
  ),
  "arabic-bilingual-question": screen(
    "arabic-bilingual-question",
    1655,
    348,
    t(
      "سؤال استبيان بالعربية وتحته الإنجليزية",
      "Arabic survey question with English below",
    ),
  ),
  "arabic-text-check": screen(
    "arabic-text-check",
    1632,
    717,
    t(
      "مدقق النصوص يجد علامات تعجب مكررة وتطويلاً",
      "Text checker identifying repeated exclamation marks and stretched letters",
    ),
  ),
  "assets-list": screen(
    "assets-list",
    2196,
    476,
    t(
      "قائمة الملفات بالاسم والصيغة والحجم والحالة",
      "Files by name, format, size and status",
    ),
  ),
  "assets-logo-files": screen(
    "assets-logo-files",
    2200,
    436,
    t(
      "ثلاثة ملفات شعار، وتحت كل ملف استخدامه وحالته",
      "Three logo files with their uses and status",
    ),
  ),
  "departments-cards": screen(
    "departments-cards",
    2200,
    338,
    t(
      "صفحات أقسام التسويق والموارد البشرية وخدمة العملاء",
      "Marketing, HR and customer service pages",
    ),
  ),
  "discovery-analysis-results": screen(
    "discovery-analysis-results",
    1944,
    320,
    t(
      "نتائج التحليل: تعارض محتمل، وفجوة، وتوجه مقترح",
      "Analysis showing a conflict, a gap and a suggested direction",
    ),
  ),
  "discovery-call-notes": screen(
    "discovery-call-notes",
    1944,
    456,
    t(
      "ملاحظات مكالمتين مع التاريخ وعدد الكلمات",
      "Two calls with dates and word counts",
    ),
  ),
  "discovery-question-editor": screen(
    "discovery-question-editor",
    1644,
    626,
    t(
      "أسئلة القسم الأول باللغتين مع التعديل والحذف",
      "Bilingual questions in the first section with editing and deletion",
    ),
  ),
  "discovery-status-table": screen(
    "discovery-status-table",
    2228,
    902,
    t(
      "حالة كل استبيان وعدد الأسئلة التي أُجيب عنها",
      "Questionnaire status and number of answers",
    ),
  ),
  "discovery-templates": screen(
    "discovery-templates",
    2196,
    510,
    t(
      "قوالب الاستبيان مع عدد الأسئلة والوقت المتوقع",
      "Templates with question counts and estimated time",
    ),
  ),
  "guide-editor-canvas": screen(
    "guide-editor-canvas",
    2052,
    1554,
    t(
      "غلاف الدليل محدد داخل المحرر، وتحته الألوان المعتمدة",
      "Selected guide cover in the editor with approved colors below",
    ),
  ),
  "guide-password": screen(
    "guide-password",
    1380,
    960,
    t("شاشة كلمة المرور قبل فتح الدليل", "Password prompt for the guidelines"),
  ),
  "guide-style-cards": screen(
    "guide-style-cards",
    2200,
    944,
    t(
      "أسلوب البطاقات: نسخ الشعار ولوحة الألوان",
      "Card layout with logo variants and palette",
    ),
  ),
  "guide-visitor-view": screen(
    "guide-visitor-view",
    2880,
    2000,
    t(
      "دليل هوية زاروك كما يراه الزائر",
      "Zarook guidelines as a visitor sees them",
    ),
  ),
  "handoff-client-notes": screen(
    "handoff-client-notes",
    1440,
    864,
    t(
      "ملاحظات العميل الأخيرة على الدليل",
      "Recent client feedback on the guide",
    ),
  ),
  "handoff-version-history": screen(
    "handoff-version-history",
    1944,
    696,
    t(
      "ثلاثة إصدارات محفوظة بأسمائها وتواريخها",
      "Three saved versions with names and dates",
    ),
  ),
  "identity-color-check": screen(
    "identity-color-check",
    1910,
    921,
    t(
      "نتيجة فحص منشور: لونان مطابقان ولون خارج اللوحة مع أقرب بديل",
      "Two matching colors and one outside the palette with a suggested replacement",
    ),
  ),
  "identity-colors": screen(
    "identity-colors",
    2200,
    376,
    t(
      "ألوان زاروك مع قيمة كل لون ودرجة تباينه",
      "Zarook color values and contrast",
    ),
  ),
  "identity-logo-slots": screen(
    "identity-logo-slots",
    2200,
    496,
    t(
      "الشعار العربي والشعار اللاتيني والرمز، كل واحد في خانته ومعتمد",
      "Approved Arabic and Latin logos and symbol in separate slots",
    ),
  ),
  "identity-type-lab": screen(
    "identity-type-lab",
    2200,
    474,
    t(
      "جملة عربية وترجمتها في مختبر الخطوط، مع الحجم وتباعد الأسطر",
      "Arabic sentence and translation with type size and line spacing",
    ),
  ),
  "kit-fonts-tokens": screen(
    "kit-fonts-tokens",
    1976,
    416,
    t(
      "تنزيل الخطوط ورموز الألوان والدليل",
      "Downloads for fonts, color tokens and guidelines",
    ),
  ),
  "kit-logos": screen(
    "kit-logos",
    1976,
    512,
    t("تنزيل الشعار بصيغ SVG وPNG وPDF", "Logo downloads in SVG, PNG and PDF"),
  ),
  "leadership-links": screen(
    "leadership-links",
    1354,
    960,
    t("رابط لكل قيادي وحالة إجابته", "Each leader’s link and response status"),
  ),
  "leadership-report": screen(
    "leadership-report",
    1910,
    1221,
    t(
      "تقرير التوافق: ما اتفقت عليه القيادة وما اختلفت فيه",
      "Report showing agreement and differences among leaders",
    ),
  ),
  "mcp-connect": screen(
    "mcp-connect",
    1944,
    660,
    t(
      "عنوان الربط وخطوات ChatGPT والتطبيقات المتصلة",
      "Connection address, ChatGPT setup and connected apps",
    ),
  ),
  "mockup-business-card": screen(
    "mockup-business-card",
    1354,
    1746,
    t(
      "بطاقة عمل بهوية زاروك مع تعديل النص وتنزيل الصورة",
      "Zarook business card with text editing and download",
    ),
  ),
  "mockup-gallery": screen(
    "mockup-gallery",
    1910,
    1038,
    t("ستة نماذج بهوية زاروك", "Six Zarook mockups"),
  ),
  "nabeeh-draft-review": screen(
    "nabeeh-draft-review",
    1944,
    514,
    t(
      "مسودة التموضع: النص الحالي بجانب مقترح المساعد نبيه، ومعها الاعتماد والتعديل والرفض",
      "Current positioning beside Nabeeh’s proposal with approval, editing and rejection",
    ),
  ),
  "nabeeh-panel": screen(
    "nabeeh-panel",
    1458,
    2028,
    t(
      "لوحة المساعد نبيه: أسئلة مقترحة من إجابات العميل والمكالمات",
      "Nabeeh’s suggested questions based on client answers and calls",
    ),
  ),
  "project-board": screen(
    "project-board",
    2232,
    382,
    t(
      "لوحة المشاريع: ستة أعمدة من الاكتشاف حتى النشر",
      "Project board with six columns from discovery to publication",
    ),
  ),
  "project-brand-summary": screen(
    "project-brand-summary",
    1924,
    813,
    t(
      "ملامح البراند: التموضع والنبرة والجمهور والألوان",
      "Brand profile with positioning, tone, audience and colors",
    ),
  ),
  "project-eight-steps": screen(
    "project-eight-steps",
    1944,
    574,
    t(
      "ثماني خطوات للمشروع، والخطوة الحالية هي الاستراتيجية",
      "Eight project steps with strategy selected",
    ),
  ),
  "strategy-options": screen(
    "strategy-options",
    2268,
    438,
    t(
      "خياران للتموضع، أحدهما معتمد والآخر بديل",
      "Two positioning options, one approved and one alternative",
    ),
  ),
  "strategy-personas": screen(
    "strategy-personas",
    2268,
    483,
    t(
      "شخصيتان من جمهور المقهى: سارة صباحاً وفيصل مساءً",
      "Two café customers, Sarah in the morning and Faisal in the evening",
    ),
  ),
  "strategy-purpose": screen(
    "strategy-purpose",
    2268,
    528,
    t(
      "جملة الغرض المعتمدة لزاروك",
      "Approved purpose statement for Zarook",
    ),
  ),
  "strategy-read-mode": screen(
    "strategy-read-mode",
    1644,
    1176,
    t(
      "استراتيجية زاروك في وضع القراءة",
      "Zarook strategy in reading mode",
    ),
  ),
  "team-approvals": screen(
    "team-approvals",
    1440,
    942,
    t(
      "قائمة الاعتماد: عنصر ينتظر وعنصر معتمد",
      "One pending and one approved item",
    ),
  ),
  "team-invite": screen(
    "team-invite",
    1944,
    208,
    t(
      "دعوة عضو بالبريد مع اختيار دوره",
      "Email invitation with a role selector",
    ),
  ),
  "team-members": screen(
    "team-members",
    1944,
    708,
    t("أعضاء البراند وأدوارهم", "Brand members and roles"),
  ),
  "tone-check-input": screen(
    "tone-check-input",
    1779,
    822,
    t(
      "منشور لمخبز السنابل قبل فحصه، مع اختيار القناة",
      "Sanabel Bakery post before review with channel selection",
    ),
  ),
  "tone-check-result": screen(
    "tone-check-result",
    1779,
    498,
    t(
      "نتيجة الفحص: ملاحظة على نبرة مبالغ فيها وصياغة بديلة",
      "Exaggerated wording flagged with a suggested alternative",
    ),
  ),
  "voice-glossary": screen(
    "voice-glossary",
    2262,
    591,
    t(
      "المصطلح المفضل ومقابله الإنجليزي وما يُتجنّب",
      "Preferred term, English equivalent and words to avoid",
    ),
  ),
  "voice-scale-examples": screen(
    "voice-scale-examples",
    2268,
    996,
    t(
      "مقياس نبرة الصوت، ومثال لما نقوله وما نتجنّبه",
      "Tone scale with examples of what we say and avoid",
    ),
  ),
});

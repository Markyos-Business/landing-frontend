import type { Cta } from "./types";
import type { Locale } from "@/lib/i18n/locales";

/*
 * The homepage, copy v6 (9 Dec 2026), direction A.
 *
 * Arabic and English sit side by side in one typed object, so a section can
 * never exist in one edition and not the other: the type will not compile.
 * The words are the approved v6 file, section by section. The strings under
 * `mock`, `timeline`, `report`, `strategy` and `guide` are the product as it
 * appears inside the pictures, the Nakhla project from the reference design.
 *
 * Prices are not here. The three pricing cards take their figures from
 * /billing/plans/ through `teaserPlans`, like every other price on the site.
 */

export type HomeFeature = { title: string; body: string };

export type HomeCopy = {
  hero: {
    title: string;
    line: string;
    primary: Cta;
    secondary: Cta;
    mock: {
      studio: string;
      nav: string[];
      brandsLabel: string;
      brands: string[];
      stagesLabel: string;
      stages: { name: string; state: "done" | "now" | "next" }[];
      doneLabel: string;
      nowLabel: string;
      panelTitle: string;
      panelBody: string;
      nabeehLabel: string;
      suggestion: string;
      actions: [string, string];
    };
  };
  who: {
    title: string;
    line: string;
    link: Cta;
    cards: [string, string, string];
  };
  discover: {
    eyebrow: string;
    title: string;
    lineStrong: string;
    line: string;
    timeline: { weeks: string[]; bars: [string, string, string] };
    report: { title: string; body: string; items: [string, string, string] };
    strategy: { title: string; body: string; cells: { label: string; value: string; latin: string; latinValue: string }[] };
    features: HomeFeature[];
  };
  build: {
    eyebrow: string;
    title: string;
    lineStrong: string;
    line: string;
    guide: { domain: string; tabs: string[]; badge: string };
    features: HomeFeature[];
  };
  nabeeh: {
    eyebrow: string;
    title: string;
    lineStrong: string;
    line: string;
    listLabel: string;
    companiesTag: string;
    rows: { name: string; does: string; companies?: boolean; href: string }[];
    cards: HomeFeature[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    line: string;
    lineStrong: string;
    teamTag: string;
    plans: { type: "freelancer" | "studio" | "company"; name: string; unit: string; line: string; cta: Cta }[];
    free: string;
    compare: Cta;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  final: { title: string; primary: Cta; secondary: Cta };
};

export const HOME: Record<Locale, HomeCopy> = {
  ar: {
    hero: {
      title: "ماركيوس هو البيت الذي تُبنى فيه العلامة، وتعيش فيه.",
      line: "من استبيان الاكتشاف إلى تسليم العميل وصوت الشركة. بالعربية والإنجليزية، ومعك نبيه في كل خطوة.",
      primary: { label: "ابدأ مجاناً", href: "/start" },
      secondary: { label: "جديد: تعرّف على نبيه", href: "/platform/nabeeh" },
      mock: {
        studio: "استوديو نقش",
        nav: ["المشاريع", "الاستبيانات", "مسودات نبيه", "التسليمات"],
        brandsLabel: "العلامات النشطة",
        brands: ["نخلة", "بيت السدو", "مدار"],
        stagesLabel: "نخلة · المراحل",
        stages: [
          { name: "استبيان الاكتشاف", state: "done" },
          { name: "تحليل الإجابات", state: "done" },
          { name: "الاستراتيجية", state: "now" },
          { name: "الهوية البصرية", state: "next" },
          { name: "موقع الدليل", state: "next" },
          { name: "التسليم", state: "next" },
        ],
        doneLabel: "مكتمل",
        nowLabel: "الآن",
        panelTitle: "التموضع",
        panelBody: "قهوة مختصة لطلاب الجامعة، بتجربة راقية وسعر يقدر عليه الطالب.",
        nabeehLabel: "نبيه:",
        suggestion: "كتبتَ «فاخرة» و«لطلاب الجامعة». الطالب اللي في بالك، كم يصرف على كوب القهوة؟",
        actions: ["أرني مثالاً", "أحتفظ بقراري"],
      },
    },
    who: {
      title: "صُنع لمن يصنع العلامات، ولمن يعيش بها.",
      line: "ماركيوس مبني على طريقة عمل الاستوديوهات الجيدة: أسئلة قبل التصميم، ونسخة واحدة من كل شيء، وتسليم لا ينتهي برابط.",
      link: { label: "كيف نعمل", href: "/about" },
      cards: ["بالعربية والإنجليزية، من أول سطر.", "من أول سؤال، إلى آخر تسليم.", "ونبيه معك في كل خطوة."],
    },
    discover: {
      eyebrow: "اكتشف وفكّر",
      title: "اعرف العلامة قبل أن تصمّمها.",
      lineStrong: "استبيان يكتبه استراتيجي، وتحليل يلتقط ما فاتك.",
      line: "الإجابات تصبح تقريراً من عشرة أقسام، والتقرير يصبح مسودات في الاستراتيجية.",
      timeline: {
        weeks: ["الأسبوع 1", "الأسبوع 2", "الأسبوع 3", "الأسبوع 4", "الأسبوع 5"],
        bars: ["استبيان الاكتشاف", "تحليل الإجابات", "مركز الاستراتيجية"],
      },
      report: {
        title: "تقرير التحليل",
        body: "التناقضات، والأسئلة الناقصة، والاتجاهات الممكنة. والتحليل الأول لكل مشروع مجاني.",
        items: ["تناقض: «فاخرة» و«أرخص سعر»", "سؤال ناقص: من المنافس الأقرب؟", "اتجاه ممكن: فخامة قريبة"],
      },
      strategy: {
        title: "مركز الاستراتيجية",
        body: "الرؤية والقيم والجمهور والنبرة، باللغتين، في صفحة يرجع لها الجميع.",
        cells: [
          { label: "الرؤية", value: "قهوة تشبه مدينتك.", latin: "Vision", latinValue: "Coffee like your city." },
          { label: "النبرة", value: "دافئة، واثقة.", latin: "Voice", latinValue: "Warm, confident." },
        ],
      },
      features: [
        { title: "استبيان الاكتشاف", body: "يجيب عميلك من رابط، دون حساب." },
        { title: "ملاحظات المكالمة", body: "تدخل التحليل مع الإجابات." },
        { title: "استبيان القيادة", body: "أين تتفق قيادتك، وأين تختلف." },
        { title: "المساعد الاستراتيجي", body: "يفكّر معك، قسماً قسماً." },
      ],
    },
    build: {
      eyebrow: "ابنِ وسلّم",
      title: "سلّم مركزاً حياً، لا ملفاً مضغوطاً.",
      lineStrong: "دليل يبني نفسه من ملفات المشروع.",
      line: "16 قسماً، وثمانية أشكال، وعميلك يستلم رابطاً باسم علامته.",
      guide: { domain: "nakhla.markyos.com", tabs: ["الاستراتيجية", "الشعارات", "الخطوط", "الدليل"], badge: "تم التسليم" },
      features: [
        { title: "مركز الأصول", body: "نسخة واحدة صحيحة من كل ملف." },
        { title: "موقع الدليل", body: "غيّر لوناً، فيتغيّر في كل صفحة." },
        { title: "صانع الموك اب", body: "شاهدها قبل أن تطبعها." },
        { title: "التسليم", body: "يتسلّم عميلك علامته، باسمه." },
      ],
    },
    nabeeh: {
      eyebrow: "نبيه",
      title: "نبيه يلاحظ ما يفوتك.",
      lineStrong: "مرشد يقرأ علامتك أنت، لا الإنترنت.",
      line: "يسأل قبل أن يقول، ويُريك قبل أن يحكم. والقرار لك.",
      listLabel: "نبيه يعمل في",
      companiesTag: "للشركات",
      rows: [
        { name: "استبيان الاكتشاف", does: "يحلّل الإجابات", href: "/platform/discovery-forms" },
        { name: "مركز الاستراتيجية", does: "يكتب المسودات", href: "/platform/strategy-hub" },
        { name: "موقع الدليل", does: "يكتب نصوص الأقسام باللغتين", href: "/platform/guideline-site" },
        { name: "صانع الموك اب", does: "يصنع المشهد", href: "/platform/mockup-builder" },
        { name: "فحص النبرة", does: "درجة من 100 مع السبب", companies: true, href: "/platform/tone-checker" },
        { name: "«اسأل علامتك»", does: "يجيب فريقك من المركز", companies: true, href: "/platform/viewers-sharing" },
      ],
      cards: [
        { title: "عميلك لا يراه أبداً", body: "كل ما يصل عميلك يحمل اسمك أنت. نبيه مدرّبك الخاص." },
        { title: "يقترح، ولا يقرر", body: "كل مسودة تُظهر مصدرها، ولا يتغيّر شيء حتى تقبله. ولا يرسم شعاراً أبداً." },
      ],
    },
    pricing: {
      eyebrow: "الأسعار",
      title: "ابدأ مجاناً. ادفع حين يبدأ العمل.",
      line: "14 يوماً دون بطاقة على كل باقة مدفوعة.",
      lineStrong: "وخصم 30% على أول ثلاثة أشهر.",
      teamTag: "للفرق",
      plans: [
        { type: "freelancer", name: "مستقل", unit: "شهرياً", line: "حتى 3 علامات نشطة. تعمل وحدك، وعملاؤك كُثر.", cta: { label: "جرّب 14 يوماً", href: "/start?type=freelancer" } },
        { type: "studio", name: "استوديو", unit: "شهرياً", line: "حتى 10 علامات نشطة و5 أعضاء. والمسلّمة لا تُحتسب.", cta: { label: "جرّب 14 يوماً", href: "/start?type=studio" } },
        { type: "company", name: "شركة", unit: "لكل علامة", line: "5 محرّرين، ومشاهدون بلا حد، وفحص النبرة.", cta: { label: "جرّب 14 يوماً", href: "/start?type=company" } },
      ],
      free: "والمجانية للتجربة: علامة واحدة، ومشروع جديد كل 30 يوماً.",
      compare: { label: "قارن كل الحدود", href: "/pricing#compare" },
    },
    faq: {
      title: "أسئلة قصيرة",
      items: [
        { q: "هل أحتاج بطاقة للتجربة؟", a: "لا. 14 يوماً كاملة دون بطاقة، وبعدها تختار خطتك أو تبقى على المجانية." },
        { q: "من نبيه؟", a: "الذكاء الاصطناعي داخل ماركيوس. يقرأ علامتك، ويكتب مسودات، ولا يغيّر شيئاً دون موافقتك." },
        { q: "هل يرى عميلي نبيه؟", a: "لا. كل ما يصل عميلك يحمل اسمك أنت." },
        { q: "هل ماركيوس أداة تصميم؟", a: "لا. صمّم في Figma أو Illustrator، وماركيوس يحيط التصميم بكل ما يحتاجه." },
        { q: "هل أحتاج استوديو لأستخدمه؟", a: "لا. الشركة تبدأ وحدها، وتدعو الاستوديو إن أرادت." },
        { q: "كيف أدفع؟", a: "عبر PayPal بالدولار الأمريكي. وبطاقات مدى قريباً." },
      ],
    },
    final: {
      title: "ابنِ الهوية. سلّمها. وأبقِها حيّة.",
      primary: { label: "ابدأ مجاناً", href: "/start" },
      secondary: { label: "تواصل معنا", href: "/contact" },
    },
  },
  en: {
    hero: {
      title: "Markyos is where brands are built, and where they live.",
      line: "From the discovery form to the client handoff and the company's voice. In Arabic and English, with Nabeeh at every step.",
      primary: { label: "Start free", href: "/start" },
      secondary: { label: "New: Meet Nabeeh", href: "/platform/nabeeh" },
      mock: {
        studio: "Naqsh Studio",
        nav: ["Projects", "Forms", "Nabeeh drafts", "Handoffs"],
        brandsLabel: "Active brands",
        brands: ["Nakhla", "Bait Al Sadu", "Madar"],
        stagesLabel: "Nakhla · Stages",
        stages: [
          { name: "Discovery form", state: "done" },
          { name: "Answer analysis", state: "done" },
          { name: "Strategy", state: "now" },
          { name: "Visual identity", state: "next" },
          { name: "Guideline site", state: "next" },
          { name: "Handoff", state: "next" },
        ],
        doneLabel: "Done",
        nowLabel: "Now",
        panelTitle: "Positioning",
        panelBody: "Specialty coffee for university students: a refined experience at a price a student can manage.",
        nabeehLabel: "Nabeeh:",
        suggestion: "You wrote “premium” and “for students”. The student you have in mind, how much do they spend on a coffee?",
        actions: ["Show me an example", "Keep my call"],
      },
    },
    who: {
      title: "Made for the people who make brands, and the people who live them.",
      line: "Markyos is built on how good studios work: questions before design, one version of everything, and a handoff that doesn't end with a link.",
      link: { label: "How we work", href: "/about" },
      cards: ["Arabic and English, from the first line.", "From the first question to the final handoff.", "And Nabeeh, at every step."],
    },
    discover: {
      eyebrow: "Discover and think",
      title: "Know the brand before you design it.",
      lineStrong: "A form a strategist wrote, and an analysis that catches what you missed.",
      line: "The answers become a ten-part report, and the report becomes strategy drafts.",
      timeline: {
        weeks: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
        bars: ["Discovery form", "Answer analysis", "Strategy hub"],
      },
      report: {
        title: "The analysis report",
        body: "Contradictions, missing questions and possible directions. The first analysis on every project is free.",
        items: ["Contradiction: “premium” and “cheapest price”", "Missing question: who's the closest competitor?", "Possible direction: approachable premium"],
      },
      strategy: {
        title: "The strategy hub",
        body: "Vision, values, audience and voice, in both languages, on one page everyone comes back to.",
        cells: [
          { label: "الرؤية", value: "قهوة تشبه مدينتك.", latin: "Vision", latinValue: "Coffee like your city." },
          { label: "النبرة", value: "دافئة، واثقة.", latin: "Voice", latinValue: "Warm, confident." },
        ],
      },
      features: [
        { title: "Discovery forms", body: "Your client answers from a link, no account needed." },
        { title: "Call notes", body: "They go into the analysis with the answers." },
        { title: "Leadership alignment", body: "Where your leaders agree, and where they don't." },
        { title: "Strategy assistant", body: "Thinks it through with you, part by part." },
      ],
    },
    build: {
      eyebrow: "Build and deliver",
      title: "Hand over a live hub, not a zip file.",
      lineStrong: "A guide that builds itself from the project's files.",
      line: "16 sections, 8 looks, and your client gets a link with their brand's name on it.",
      guide: { domain: "nakhla.markyos.com", tabs: ["Strategy", "Logos", "Type", "Guide"], badge: "Handed off" },
      features: [
        { title: "Asset library", body: "One right version of every file." },
        { title: "Guideline site", body: "Change a colour, and every page changes." },
        { title: "Mockup builder", body: "See it before you print it." },
        { title: "Handoff", body: "Your client gets their brand, with their name on it." },
      ],
    },
    nabeeh: {
      eyebrow: "Nabeeh",
      title: "Nabeeh notices what you'd miss.",
      lineStrong: "A mentor that reads your brand, not the internet.",
      line: "It asks before it tells, and shows before it judges. You decide.",
      listLabel: "Nabeeh works in",
      companiesTag: "Companies",
      rows: [
        { name: "Discovery forms", does: "Analyses the answers", href: "/platform/discovery-forms" },
        { name: "Strategy hub", does: "Writes the drafts", href: "/platform/strategy-hub" },
        { name: "Guideline site", does: "Writes the section copy in both languages", href: "/platform/guideline-site" },
        { name: "Mockup builder", does: "Makes the scene", href: "/platform/mockup-builder" },
        { name: "Tone check", does: "A score out of 100, with the reason", companies: true, href: "/platform/tone-checker" },
        { name: "Ask the Brand", does: "Answers your team from the hub", companies: true, href: "/platform/viewers-sharing" },
      ],
      cards: [
        { title: "Your client never sees it", body: "Everything your client gets carries your name. Nabeeh is your private coach." },
        { title: "It suggests. You decide", body: "Every draft shows its source, and nothing changes until you accept it. It never draws a logo." },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Start free. Pay when it's working.",
      line: "14 days with no card on every paid plan.",
      lineStrong: "And 30% off your first three months.",
      teamTag: "For teams",
      plans: [
        { type: "freelancer", name: "Freelancer", unit: "a month", line: "Up to 3 active brands. You work alone. Your clients don't.", cta: { label: "Try 14 days", href: "/start?type=freelancer" } },
        { type: "studio", name: "Studio", unit: "a month", line: "Up to 10 active brands and 5 members. Handed off brands don't count.", cta: { label: "Try 14 days", href: "/start?type=studio" } },
        { type: "company", name: "Company", unit: "per brand", line: "5 editors, unlimited viewers, and the tone check.", cta: { label: "Try 14 days", href: "/start?type=company" } },
      ],
      free: "And a free plan to try it: one brand, one new project every 30 days.",
      compare: { label: "Compare every limit", href: "/pricing#compare" },
    },
    faq: {
      title: "Short questions",
      items: [
        { q: "Do I need a card for the trial?", a: "No. 14 full days with no card. Then pick a plan, or stay on Free." },
        { q: "Who is Nabeeh?", a: "The AI inside Markyos. It reads your brand, drafts words, and changes nothing without your approval." },
        { q: "Will my client see Nabeeh?", a: "No. Everything your client gets carries your name." },
        { q: "Is Markyos a design tool?", a: "No. Design in Figma or Illustrator. Markyos holds everything around the design." },
        { q: "Do I need a studio to use it?", a: "No. A company can start on its own, and invite a studio if it wants." },
        { q: "How do I pay?", a: "Through PayPal, in US dollars. Mada cards are coming soon." },
      ],
    },
    final: {
      title: "Build it. Hand it over. Keep it alive.",
      primary: { label: "Start free", href: "/start" },
      secondary: { label: "Talk to us", href: "/contact" },
    },
  },
};

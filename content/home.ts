import type { Cta } from "./types";
import type { Locale } from "@/lib/i18n/locales";

/*
 * The homepage, copy v7, rendered in the site's original Story architecture:
 * every v7 homepage section (Hero S01, Problem, Audiences & Review cards,
 * Workflow S02 & Bilingual S08 with 3D timeline, Nabeeh + MCP G1 + Voice Check
 * S06 with interactive :has list, Single Source S07 with 3D angled guideline
 * sheets, live Pricing, Founder note, FAQ, and Closing CTA).
 *
 * Prices are never hard-coded here; StoryPricing reads live figures from
 * /billing/plans/ via `teaserPlans`.
 */

export type HomeFeature = { title: string; body: string };

export type HomeWhoCard = {
  title: string;
  body: string;
  primary: Cta;
  secondary?: Cta;
};

export type HomeCopy = {
  hero: {
    title: string;
    line: string;
    primary: Cta;
    secondary: Cta;
    /** Under the buttons, quieter than them: the trial terms. */
    reassurance: string;
    /** A text link that scrolls to the Nabeeh demo on this page. */
    demoLink: { label: string; href: `#${string}` };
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
    /* Two audiences, equal weight. The third card ("you decide") moved into
       the Nabeeh section, next to the demo it describes (19 Dec 2026). */
    cards: [HomeWhoCard, HomeWhoCard];
  };
  discover: {
    eyebrow: string;
    title: string;
    lineStrong: string;
    line: string;
    link: Cta;
    secondaryLink: Cta;
    timeline: { weeks: string[]; bars: [string, string, string] };
    workflowCard: {
      title: string;
      body: string;
      projects: [string, string][];
      link: Cta;
    };
    bilingualCard: {
      title: string;
      body: string;
      link: Cta;
      cells: { label: string; value: string; latin: string; latinValue: string }[];
    };
    features: HomeFeature[];
  };
  nabeeh: {
    eyebrow: string;
    title: string;
    lineStrong: string;
    link: Cta;
    /** The person, not Nabeeh, approves: set beside the demo. */
    control: { title: string; body: string };
    listLabel: string;
    companiesTag: string;
    rows: { name: string; does: string; companies?: boolean; href: string }[];
    mcpCard: {
      title: string;
      body: string;
      captureId: string;
      link: Cta;
    };
    voiceCard: {
      title: string;
      body: string;
      beforeLabel: string;
      beforeText: string;
      afterLabel: string;
      afterText: string;
      link: Cta;
    };
  };
  build: {
    identity: { title: string; body: string; link: Cta };
    eyebrow: string;
    title: string;
    lineStrong: string;
    line: string;
    link: Cta;
    guide: {
      domain: string;
      tabs: string[];
      badge: string;
      /* The asset-update loop: a logo replaced in the library (the product's
         own "Replace" action on a logo slot) and the guide that references
         it. No version numbers: the product does not show any. */
      brand: string;
      asset: { library: string; name: string; action: string; updated: string };
    };
    features: HomeFeature[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    line: string;
    teamTag: string;
    plans: { type: "freelancer" | "studio" | "company"; name: string; unit: string; line: string; cta: Cta }[];
    free: string;
    compare: Cta;
  };
  founder: {
    title: string;
    body: string;
    author: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  final: { title: string; primary: Cta; secondary: Cta };
};

export const HOME: Record<Locale, HomeCopy> = {
  ar: {
    hero: {
      title: "براندك في مكان واحد، وفريقك كله يعمل منه.",
      line: "اجمع استراتيجية البراند وهويته وملفاته في ماركيوس، واسأل نبيه عن قراراتك بالعربية أو الإنجليزية.",
      primary: { label: "أصمّم لعملائي", href: "/start?type=studio" },
      secondary: { label: "أدير براند شركتي", href: "/start?type=company" },
      reassurance: "جرّب 14 يوماً مجاناً، دون بطاقة بنكية.",
      demoLink: { label: "شاهد كيف يعمل المساعد نبيه", href: "#nabeeh" },
      mock: {
        studio: "استوديو نقش",
        nav: ["المشاريع", "الاستبيانات", "مسودات المساعد", "التسليمات"],
        brandsLabel: "البراندات النشطة",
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
        panelBody: "قهوة فاخرة لطلاب الجامعة، بسعر يقدر عليه الطالب.",
        nabeehLabel: "المساعد نبيه:",
        suggestion: "كتبتَ «فاخرة» و«لطلاب الجامعة». كم يدفع الطالب في كوب القهوة كل يوم؟",
        actions: ["أرني مثالاً", "أحتفظ بقراري"],
      },
    },
    who: {
      title: "كم مرة سألك أحدهم: أي شعار نستخدم؟",
      line: "الشعار في الإيميل، والألوان في ملف قديم، والنبرة في رأس المصمّم. فيعمل كل شخص بنسخته، ويتغيّر براندك من رسالة إلى أخرى.",
      cards: [
        {
          title: "تبني براندات لعملائك؟",
          body: "تعرف أين وصل كل مشروع، وما الذي ينتظر ردك اليوم. سواء عملت وحدك أو مع فريق. وأول تحليل موجز مجاني.",
          primary: { label: "أعمل مستقلاً", href: "/solutions/freelancers" },
          secondary: { label: "أدير استوديو", href: "/solutions/studios" },
        },
        {
          title: "تدير براند شركتك؟",
          body: "يجد الموظف الشعار والصياغة المعتمدة دون أن يسألك. ويفحص رسالته مع المساعد نبيه قبل إرسالها للعميل.",
          primary: { label: "جهّز براند شركتك", href: "/solutions/companies" },
        },
      ],
    },
    discover: {
      link: { label: "قارن طرق العمل", href: "/compare" },
      secondaryLink: { label: "خطط التطوير", href: "/roadmap" },
      eyebrow: "مراحل المشروع",
      title: "من أول سؤال للعميل حتى تسليم الدليل",
      lineStrong: "ابدأ بإجابات العميل.",
      line: "راجع مع نبيه ما ينقص الموجز، واكتب الاستراتيجية، ثم شارك دليل الهوية مع فريقك.",
      timeline: {
        weeks: ["الأسبوع 1", "الأسبوع 2", "الأسبوع 3", "الأسبوع 4", "الأسبوع 5"],
        bars: ["استبيان الاكتشاف", "تحليل الموجز", "مركز الاستراتيجية"],
      },
      workflowCard: {
        title: "الخطوة التالية لكل مشروع",
        body: "ترى من ينتظر مراجعتك ومن ينتظر رد العميل، من الاستبيان حتى اعتماد الدليل.",
        projects: [["نخلة", "مراجعة الموجز"], ["بيت السدو", "اختيار الخطوط"], ["مدار", "اعتماد الدليل"]],
        link: { label: "شاهد مراحل المشروع", href: "/solutions/client-projects" },
      },
      bilingualCard: {
        title: "نبرة البراند باللغتين",
        body: "احفظ قاعدة النبرة وأمثلتها جنباً إلى جنب ليختار فريقك التعبير المناسب لكل جمهور.",
        link: { label: "شاهد التجربة باللغتين", href: "/platform/arabic" },
        cells: [
          { label: "العربية", value: "أبشر، نتابع طلبك.", latin: "English", latinValue: "We'll look into it for you." },
          { label: "القاعدة", value: "واضحة وقريبة.", latin: "Rule", latinValue: "Clear and warm." },
        ],
      },
      features: [
        { title: "الاكتشاف والتحليل", body: "استبيان دون حساب، وتحليل من عشرة أقسام." },
        { title: "ملاحظات المكالمة", body: "أضف ما قيل في المكالمة، ليقرأه التحليل مع الإجابات." },
        { title: "توافق القيادة", body: "اعرف أين يختلف المسؤولون قبل كتابة الاستراتيجية." },
        { title: "المصدر بجانب المسودة", body: "ترى إجابة العميل التي بُني عليها كل اقتراح." },
      ],
    },
    nabeeh: {
      eyebrow: "مساعدك نبيه، خبير البراند",
      title: "اسأل نبيه عن قرارات براندك",
      lineStrong: "يرجع نبيه إلى دليل البراند ليجيب عن لون أو يراجع ردّاً للعميل. وإذا غاب الجواب عن الدليل، يخبرك بذلك.",
      link: { label: "تعرّف على المساعد نبيه", href: "/platform/nabeeh" },
      control: {
        title: "القرار لك.",
        body: "ترى مصدر كل اقتراح بجانبه، ثم تعتمده أو تعدّله أو تتجاهله. ولا يدخل براندك شيء قبل موافقتك.",
      },
      listLabel: "أين يعمل المساعد نبيه والربط",
      companiesTag: "للشركات",
      rows: [
        { name: "الاكتشاف وتحليل الموجز", does: "يلخّص الموجز في عشرة أقسام، ويقترح ما ينقصه", href: "/solutions/discovery" },
        { name: "مركز الاستراتيجية", does: "يحوّل إجابات العميل إلى مسودات، ومعها مصدرها", href: "/platform/strategy-hub" },
        { name: "مواقع أدلة الهوية", does: "دليل باللغتين، يُفتح من رابط", href: "/solutions/guideline-sites" },
        { name: "ربط أدوات الذكاء (MCP)", does: "تقرأ أدواتك نبرتك ومصطلحاتك قبل أن تكتب", href: "/platform/mcp" },
        { name: "فحص النبرة", does: "يبيّن ما يشبه براندك في النص، وما يحتاج تعديلاً", companies: true, href: "/solutions/tone-checker" },
        { name: "«اسأل براندك»", does: "يجيب الموظف مما اعتمدتموه، ومعه المصدر", companies: true, href: "/solutions/brand-hub" },
      ],
      mcpCard: {
        title: "براندك حاضر داخل ChatGPT وClaude",
        body: "اربطهما بماركيوس مرة واحدة، فيقرآن نبرتك ومصطلحاتك قبل أن يكتبا. وما يقترحانه على الاستراتيجية ينتظر موافقتك. في الباقات المدفوعة.",
        captureId: "G1",
        link: { label: "كيف أربط أدواتي؟", href: "/platform/mcp" },
      },
      voiceCard: {
        title: "هل هذا الرد يشبهنا؟",
        body: "إذا كانت قاعدتك «حدّد الموعد بوضوح»، فعبارة «طلبك بيوصل قريب» تترك العميل ينتظر. إذا تأكد موعد التوصيل، تقدر تقول «نعتذر عن التأخير. طلبك يوصلك بكرة».",
        beforeLabel: "قبل التعديل",
        beforeText: "«طلبك بيوصل قريب»",
        afterLabel: "بصوت براندك",
        afterText: "«نعتذر عن التأخير. طلبك يوصلك بكرة»",
        link: { label: "جرّب فحص النبرة", href: "/solutions/tone-checker" },
      },
    },
    build: {
      identity: {
        title: "جرّب ألوان الهوية قبل الطباعة",
        body: "اختر لوناً لهوية نخلة وشاهد كيف يظهر الشعار على عبوة البن والكوب معاً.",
        link: { label: "استكشف الهوية البصرية", href: "/platform/visual-identity" },
      },
      eyebrow: "مكتبة الأصول وموقع الدليل",
      title: "حدّث الشعار في المكتبة ليظهر في الدليل",
      lineStrong: "استبدل الملف وانشر التحديث.",
      line: "يجد فريقك النسخة المعتمدة على رابط الدليل نفسه.",
      link: { label: "استكشف المنصة", href: "/platform" },
      guide: {
        domain: "nakhla.markyos.com",
        tabs: ["الاستراتيجية", "الشعارات", "الخطوط", "الدليل"],
        badge: "مرجع حيّ",
        brand: "نخلة",
        asset: { library: "مكتبة الأصول", name: "الشعار الأساسي", action: "استبدال", updated: "تحدّث الدليل" },
      },
      features: [
        { title: "مكتبة الأصول", body: "كل نسخة من الشعار باسمها وحالتها." },
        { title: "مواقع أدلة الهوية", body: "ثمانية أنماط و16 قسماً، باللغتين." },
        { title: "نماذج التطبيق", body: "شاهد شعارك على بطاقة ولافتة قبل الطباعة." },
        { title: "تسليم البراند", body: "سلّم الدليل والملفات معاً." },
      ],
    },
    pricing: {
      eyebrow: "الأسعار",
      title: "ابدأ مجاناً، واشترك حين يكبر عملك",
      line: "جرّب أي باقة 14 يوماً دون بطاقة، ثم اشترك أو أكمل على المجانية.",
      teamTag: "للفرق",
      plans: [
        { type: "freelancer", name: "مستقل", unit: "شهرياً", line: "3 براندات نشطة، وعضو واحد، و20 جيجابايت.", cta: { label: "جرّب باقة المستقل", href: "/start?type=freelancer" } },
        { type: "studio", name: "استوديو", unit: "شهرياً", line: "10 براندات نشطة، و5 أعضاء، و100 جيجابايت.", cta: { label: "جرّب باقة الاستوديو", href: "/start?type=studio" } },
        { type: "company", name: "شركة", unit: "لكل براند", line: "5 محرّرين، ومشاهدون بلا حد، وفحص النبرة.", cta: { label: "جرّب باقة الشركة", href: "/start?type=company" } },
      ],
      free: "لست جاهزاً للاشتراك؟ المجانية تشمل برانداً واحداً.",
      compare: { label: "قارن الباقات", href: "/pricing" },
    },
    founder: {
      title: "لماذا بنينا ماركيوس؟",
      body: "بعد تسليم الهوية تبدأ أسئلة جديدة. أي شعار نستخدم هنا؟ وكيف نكتب هذه الرسالة؟ بنينا ماركيوس حتى تظل قرارات البراند في متناول من يطبّقها.",
      author: "عبدالله سعيدان، مؤسس ماركيوس",
    },
    faq: {
      title: "أسئلة شائعة",
      items: [
        { q: "هل أحتاج إلى مصمّم أو استوديو؟", a: "لا. ابدأ بنفسك، وادعُ الاستوديو متى احتجته." },
        { q: "عندي هوية جاهزة. هل أبدأ من الصفر؟", a: "لا. ارفع الشعار والألوان والخطوط، ويُبنى الدليل منها." },
        { q: "هل أحتاج استراتيجية مكتملة؟", a: "لا. ابدأ بالجمهور والتموضع، وأكمل الباقي مع المساعد نبيه." },
        { q: "هل يصمّم المساعد نبيه شعاري؟", a: "لا. التصميم لك، والمساعد يقترح ويكتب مسودات." },
        { q: "هل يغيّر المساعد نبيه شيئاً دون علمي؟", a: "لا. كل ما يكتبه مسودة، ولا يدخل البراند حتى تقبله." },
        { q: "هل يرى العميل محادثاتي مع المساعد نبيه؟", a: "لا. يرى ما تشاركه معه فقط." },
        { q: "هل يعمل ماركيوس بالعربية؟", a: "نعم. الواجهة والاستبيان والدليل بالعربية والإنجليزية، ولكل لغة اتجاهها." },
        { q: "هل يعدّل ChatGPT براندي بعد الربط؟", a: "ليس من تلقاء نفسه. يستطيع أن يقترح تعديلاً على الاستراتيجية، فينتظر في المسودات ولا يُطبَّق إلا بموافقتك." },
        { q: "كيف أسلّم المشروع لعميلي؟", a: "يساعدك فريقنا في نقل الملكية خلال التجربة الخاصة." },
        { q: "هل أحتاج بطاقة بنكية؟", a: "لا. تبدأ التجربة دون بطاقة." },
        { q: "ماذا يحدث بعد 14 يوماً؟", a: "تختار باقة، أو تكمل على المجانية ويبقى عملك محفوظاً." },
        { q: "هل أدفع عن كل موظف؟", a: "لا. المشاهدون بلا حد في باقة الشركة، والمجانية تشمل 25 مشاهداً." },
      ],
    },
    final: {
      title: "ابدأ بالشعار. والباقي خطوة خطوة.",
      primary: { label: "أصمّم لعملائي", href: "/start?type=studio" },
      secondary: { label: "أدير براند شركتي", href: "/start?type=company" },
    },
  },
  en: {
    hero: {
      title: "One place for your brand, shared by your team.",
      line: "Keep your strategy, identity and files together in Markyos. Ask Nabeeh about brand decisions in Arabic or English.",
      primary: { label: "For my clients", href: "/start?type=studio" },
      secondary: { label: "For my company", href: "/start?type=company" },
      reassurance: "Try it free for 14 days. No card required.",
      demoLink: { label: "See Nabeeh in action", href: "#nabeeh" },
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
      title: "How often do you hear “Which logo should we use?”",
      line: "The logo is in an email, the colors in an old file and the voice in the designer’s head. Everyone works from a different version, and the brand changes from one message to the next.",
      cards: [
        {
          title: "Working on client brands?",
          body: "See where every project stands and what needs your reply today, whether you work alone or with a team. Your first brief analysis is free.",
          primary: { label: "I work solo", href: "/solutions/freelancers" },
          secondary: { label: "I run a studio", href: "/solutions/studios" },
        },
        {
          title: "Managing your company’s brand?",
          body: "Employees can find the approved logo and wording without asking you. They can also check a reply with Nabeeh before sending it to a customer.",
          primary: { label: "Set up your company brand", href: "/solutions/companies" },
        },
      ],
    },
    discover: {
      link: { label: "Compare workflows", href: "/compare" },
      secondaryLink: { label: "View roadmap", href: "/roadmap" },
      eyebrow: "The workflow",
      title: "From the first client question to guideline handoff",
      lineStrong: "Start with a client’s answer.",
      line: "Review gaps in the brief with Nabeeh, write the strategy and share the brand guidelines with your team.",
      timeline: {
        weeks: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
        bars: ["Discovery form", "Brief analysis", "Strategy hub"],
      },
      workflowCard: {
        title: "The next step for each project",
        body: "See what’s waiting for your review or a client reply, from questionnaire to guideline approval.",
        projects: [["Nakhla", "Brief review"], ["Bait Al Sadu", "Type selection"], ["Madar", "Guide approval"]],
        link: { label: "Explore the workflow", href: "/solutions/client-projects" },
      },
      bilingualCard: {
        title: "Brand voice in both languages",
        body: "Keep the rule and a sample reply side by side so writers can choose the words that fit each audience.",
        link: { label: "Explore bilingual guidelines", href: "/platform/arabic" },
        cells: [
          { label: "العربية", value: "أبشر، نتابع طلبك.", latin: "English", latinValue: "We'll look into it for you." },
          { label: "القاعدة", value: "واضحة، طبيعية.", latin: "Rule", latinValue: "Clear, natural." },
        ],
      },
      features: [
        { title: "Discovery and analysis", body: "Clients answer without an account. Get a report in ten sections." },
        { title: "Call notes", body: "Add call context straight alongside client answers." },
        { title: "Leadership alignment", body: "Spot disagreements between leaders before writing the strategy." },
        { title: "Source beside draft", body: "Every suggestion links back to the answer behind it." },
      ],
    },
    nabeeh: {
      eyebrow: "Nabeeh, your brand assistant",
      title: "Ask Nabeeh about your brand decisions",
      lineStrong: "Nabeeh checks your guidelines to answer questions about a color or review a customer reply. If the guide doesn’t have the answer, Nabeeh tells you.",
      link: { label: "Meet Nabeeh", href: "/platform/nabeeh" },
      control: {
        title: "You make the call.",
        body: "See the source beside every suggestion. Accept, edit or skip it. Nothing changes in your brand without your approval.",
      },
      listLabel: "Where Nabeeh & MCP work",
      companiesTag: "Companies",
      rows: [
        { name: "Discovery and brief analysis", does: "Organizes the brief into ten sections and flags gaps", href: "/solutions/discovery" },
        { name: "Strategy hub", does: "Turns answers into drafts tied to their source", href: "/platform/strategy-hub" },
        { name: "Guideline sites", does: "Shares bilingual guidelines through one link", href: "/solutions/guideline-sites" },
        { name: "AI connections (MCP)", does: "Lets compatible AI tools read approved terms", href: "/platform/mcp" },
        { name: "Voice checker", does: "Scores drafts against your voice with clear reasons", companies: true, href: "/solutions/tone-checker" },
        { name: "Ask the Brand", does: "Answers teammates straight from the approved hub", companies: true, href: "/solutions/brand-hub" },
      ],
      mcpCard: {
        title: "Your brand in ChatGPT and Claude",
        body: "Connect them to Markyos once so they can read your voice and terms before writing. Any Strategy change they suggest waits for your approval. On paid plans.",
        captureId: "G1",
        link: { label: "See how to connect", href: "/platform/mcp" },
      },
      voiceCard: {
        title: "Does this reply sound like us?",
        body: "If your rule is “Give a clear delivery date,” saying “Your order will arrive soon” leaves the customer guessing. Once confirmed, try “Sorry for the delay. Your order will arrive tomorrow.”",
        beforeLabel: "Before",
        beforeText: "\"Your order will arrive soon.\"",
        afterLabel: "On-brand",
        afterText: "\"Sorry for the delay. Your order will arrive tomorrow.\"",
        link: { label: "Check a draft", href: "/solutions/tone-checker" },
      },
    },
    build: {
      identity: {
        title: "Preview your colors before you print",
        body: "Pick a color for Nakhla and see how the logo looks on the coffee bag and cup together.",
        link: { label: "Explore visual identity", href: "/platform/visual-identity" },
      },
      eyebrow: "Asset library and guidelines",
      title: "Update the logo in your library and see it in the guide",
      lineStrong: "Replace the file and publish the update.",
      line: "Your team finds the approved version at the same link.",
      link: { label: "Explore Markyos", href: "/platform" },
      guide: {
        domain: "nakhla.markyos.com",
        tabs: ["Strategy", "Logos", "Type", "Guide"],
        badge: "Live hub",
        brand: "Nakhla",
        asset: { library: "Asset library", name: "Primary logo", action: "Replace", updated: "Guide updated" },
      },
      features: [
        { title: "Asset library", body: "Each logo version has a name and approval status." },
        { title: "Guideline sites", body: "Eight looks and 16 sections in both languages." },
        { title: "Mockup builder", body: "Preview your logo on a card and sign before printing." },
        { title: "Client handoff", body: "Hand over the guide and files together." },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Start free and subscribe as you grow",
      line: "Try a paid plan for 14 days without a card. Stay on Free if you don’t subscribe.",
      teamTag: "For teams",
      plans: [
        { type: "freelancer", name: "Freelancer", unit: "a month", line: "3 active brands, one seat and 20 GB.", cta: { label: "Try Freelancer", href: "/start?type=freelancer" } },
        { type: "studio", name: "Studio", unit: "a month", line: "10 active brands, 5 seats and 100 GB.", cta: { label: "Try Studio", href: "/start?type=studio" } },
        { type: "company", name: "Company", unit: "per brand", line: "5 editors, unlimited viewers and tone checks.", cta: { label: "Try Company", href: "/start?type=company" } },
      ],
      free: "Start free with one active brand and test everything before subscribing.",
      compare: { label: "Compare plans", href: "/pricing" },
    },
    founder: {
      title: "Why we built Markyos",
      body: "The day a brand guide lands in someone's inbox, the next set of questions begins. Which logo belongs here? How should this email sound? We built Markyos to keep those decisions close to the people doing the work.",
      author: "Abdullah Saeedan, Founder",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "Do I need a designer or studio?", a: "No. Start on your own and invite a studio when you need one." },
        { q: "I already have an identity. Do I start over?", a: "No. Upload your logo, colors and fonts to build the guidelines." },
        { q: "Do I need a complete strategy?", a: "No. Start with audience and positioning and work through the rest with Nabeeh." },
        { q: "Can Nabeeh design my logo?", a: "No. You do the design. Nabeeh makes suggestions and writes drafts." },
        { q: "Can Nabeeh change things without my knowledge?", a: "No. Everything stays a draft until you approve it." },
        { q: "Can clients see my chats with Nabeeh?", a: "No. They see only what you share." },
        { q: "Does Markyos support Arabic?", a: "Yes. The interface, questionnaire and guidelines support Arabic and English, each with its own reading direction." },
        { q: "Can ChatGPT edit my brand once connected?", a: "Not by itself. It can suggest a Strategy change, which waits in Drafts and applies only when you approve it." },
        { q: "How do I hand a project over to my client?", a: "Our team helps transfer ownership during the private trial." },
        { q: "Do I need a credit card?", a: "No. You can start the trial without a card." },
        { q: "What happens after 14 days?", a: "Choose a paid plan or continue on Free." },
        { q: "Do I pay for every employee?", a: "No. Company includes unlimited viewers and Free includes 25 viewers." },
      ],
    },
    final: {
      title: "Start with your logo. Take it one step at a time.",
      primary: { label: "For my clients", href: "/start?type=studio" },
      secondary: { label: "For my company", href: "/start?type=company" },
    },
  },
};

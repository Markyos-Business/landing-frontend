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
      captureId: string;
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
      title: "من أول فكرة إلى كل رسالة، نبيه يعرف علامتك.",
      line: "ماركيوس منصة لإدارة العلامات التجارية بالذكاء الاصطناعي. نبيه يساعدك تحدد ملامح علامتك وتطبّقها في شغلك اليومي بالعربي والإنجليزي.",
      primary: { label: "أصمّم لعملائي", href: "/start?type=studio" },
      secondary: { label: "أدير علامة شركتي", href: "/start?type=company" },
      reassurance: "جرّب ماركيوس 14 يوماً مجاناً، دون بطاقة بنكية.",
      demoLink: { label: "شاهد كيف يعمل نبيه", href: "#nabeeh" },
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
      title: "لماذا يصف كل فريق علامتك بطريقة مختلفة؟",
      line: "المبيعات ترجع إلى عرض قديم. التسويق يتبع آخر حملة. وخدمة العملاء تسألك كيف ترد. اتفقتم على شخصية العلامة. أين يجد الفريق هذه القرارات وقت الحاجة؟",
      cards: [
        {
          title: "تبني علامات لعملائك؟",
          body: "اعرف أي مشروع ينتظر إجابة وأي دليل جاهز للمراجعة. سواء كنت تعمل وحدك أو مع فريق، ابدأ بأول مشروع وحلّل موجزه مجاناً.",
          primary: { label: "أعمل مستقلاً", href: "/solutions/freelancers" },
          secondary: { label: "أدير استوديو", href: "/solutions/studios" },
        },
        {
          title: "تدير علامة شركتك؟",
          body: "ابدأ باستراتيجيتك الحالية أو حدّد نبرة العلامة وجمهورها بمساعدة نبيه. خلّ فريقك يرجع لنفس المصدر قبل كتابة إعلان أو الرد على عميل.",
          primary: { label: "جهّز علامة شركتك", href: "/solutions/companies" },
        },
      ],
    },
    discover: {
      link: { label: "قارن طرق العمل", href: "/compare" },
      secondaryLink: { label: "خطط التطوير", href: "/roadmap" },
      eyebrow: "مراحل المشروع",
      title: "من إجابة العميل إلى دليل الهوية",
      lineStrong: "يجيب عميلك عن الاستبيان. يلفت نبيه انتباهك إلى ما يحتاج توضيحاً، وتختار أنت ما تعتمده في الاستراتيجية.",
      line: "وحين تجهّز الهوية، يجد العميل الدليل والملفات في مكان واحد.",
      timeline: {
        weeks: ["الأسبوع 1", "الأسبوع 2", "الأسبوع 3", "الأسبوع 4", "الأسبوع 5"],
        bars: ["استبيان الاكتشاف", "تحليل الموجز", "مركز الاستراتيجية"],
      },
      workflowCard: {
        title: "كل مشروع في مرحلته، وكل خطوة واضحة",
        body: "اعرف أين وصل كل مشروع، وما الذي يحتاج مراجعتك اليوم، من اجتماعك الأول مع العميل وحتى تسليم دليل العلامة.",
        captureId: "S02",
        link: { label: "شاهد مراحل المشروع", href: "/solutions/client-projects" },
      },
      bilingualCard: {
        title: "علامة واحدة بصوت طبيعي في كل لغة",
        body: "قد تقول لعميلك «أبشر، نتابع طلبك» وتكتب بالإنجليزية “We’ll look into it for you.” حدّد ما يناسب كل جمهور واحفظ أمثلتك باللغتين.",
        link: { label: "شاهد التجربة باللغتين", href: "/platform/arabic" },
        cells: [
          { label: "العربية", value: "أبشر، نتابع طلبك.", latin: "English", latinValue: "We'll look into it for you." },
          { label: "القاعدة", value: "واضحة، طبيعية.", latin: "Rule", latinValue: "Clear, natural." },
        ],
      },
      features: [
        { title: "الاكتشاف والتحليل", body: "استبيان بدون حساب وتحليل من عشرة أقسام." },
        { title: "ملاحظات المكالمة", body: "أضف ملاحظاتك لتدخل مع إجابات العميل." },
        { title: "توافق القيادة", body: "اجمع إجابات المسؤولين قبل اعتماد الصياغة." },
        { title: "المصدر بجانب المسودة", body: "كل اقتراح يعرض الإجابة التي استند إليها." },
      ],
    },
    nabeeh: {
      eyebrow: "نبيه، مساعد علامتك",
      title: "اسأل نبيه قبل أن تعتمد النص",
      lineStrong: "«هل يناسب هذا الرد عميلاً تأخر طلبه؟» يرجع نبيه إلى نبرة علامتك، ويوضّح أين يحتاج الرد إلى تعديل.",
      link: { label: "تعرّف على نبيه", href: "/platform/nabeeh" },
      control: {
        title: "القرار لك.",
        body: "يعرض نبيه سبب كل اقتراح والمصدر الذي استند إليه. اعتمد ما يناسب علامتك، وعدّل الباقي أو تجاهله.",
      },
      listLabel: "أين يعمل نبيه والربط",
      companiesTag: "للشركات",
      rows: [
        { name: "الاكتشاف وتحليل الموجز", does: "يلخّص الموجز في عشرة أقسام ويقترح الأسئلة الناقصة", href: "/solutions/discovery" },
        { name: "مركز الاستراتيجية", does: "يحوّل الإجابات إلى مسودات مرتبطة بمصدرها", href: "/platform/strategy-hub" },
        { name: "مواقع أدلة الهوية", does: "يبني الدليل باللغتين مع قواعد الاستخدام", href: "/solutions/guideline-sites" },
        { name: "ربط أدوات الذكاء (MCP)", does: "تقرأ أدواتك المتوافقة مصطلحاتك ونبرتك", href: "/platform/mcp" },
        { name: "فحص النبرة", does: "يوضّح أين يتوافق النص مع صوتك وسبب كل ملاحظة", companies: true, href: "/solutions/tone-checker" },
        { name: "«اسأل علامتك»", does: "يجيب فريقك من مركز العلامة المعتمد", companies: true, href: "/solutions/brand-hub" },
      ],
      mcpCard: {
        title: "خلّ أدواتك تعرف علامتك",
        body: "اربط ChatGPT أو Claude بماركيوس عبر MCP، فيرجع إلى نبرة علامتك ومصطلحاتها المعتمدة دون أن تنسخ الدليل في كل محادثة. الربط للقراءة فقط، ومتاح في الباقات المدفوعة.",
        captureId: "G1",
        link: { label: "كيف أربط أدواتي؟", href: "/platform/mcp" },
      },
      voiceCard: {
        title: "هل هذا الرد يشبهنا؟",
        body: "إذا كانت قاعدتك «حدّد الموعد بوضوح»، فعبارة «طلبك بيوصل قريب» تترك العميل ينتظر. إذا تأكد موعد التوصيل، تقدر تقول «نعتذر عن التأخير. طلبك يوصلك بكرة».",
        beforeLabel: "قبل التعديل",
        beforeText: "«طلبك بيوصل قريب»",
        afterLabel: "بصوت علامتك",
        afterText: "«نعتذر عن التأخير. طلبك يوصلك بكرة»",
        link: { label: "جرّب فحص النبرة", href: "/solutions/tone-checker" },
      },
    },
    build: {
      eyebrow: "أصل واحد لكل استخدام",
      title: "غيّر الأصل مرة واحدة",
      lineStrong: "حدّث الشعار في مكتبة الأصول، فيظهر التحديث في أقسام الدليل المرتبطة به.",
      line: "ويجد فريقك الشعار المعتمد والمصطلحات الصحيحة في مكان واحد، دون البحث في المحادثات.",
      link: { label: "استكشف المنصة", href: "/platform" },
      guide: {
        domain: "nakhla.markyos.com",
        tabs: ["الاستراتيجية", "الشعارات", "الخطوط", "الدليل"],
        badge: "مرجع حيّ",
        brand: "نخلة",
        asset: { library: "مكتبة الأصول", name: "الشعار الأساسي", action: "استبدال", updated: "تحدّث الدليل" },
      },
      features: [
        { title: "مكتبة الأصول", body: "الشعارات الأساسية والأحادية والمعكوسة في مكان واحد." },
        { title: "مواقع أدلة الهوية", body: "ثمانية أنماط و16 قسماً باللغتين." },
        { title: "نماذج التطبيق", body: "شاهد شعارك المعتمد على العبوة قبل طباعتها." },
        { title: "تسليم العلامة", body: "سلّم الدليل والملفات معاً لعميلك." },
      ],
    },
    pricing: {
      eyebrow: "الأسعار",
      title: "ابدأ مجاناً",
      line: "جرّب الباقة المدفوعة 14 يوماً دون بطاقة، أو استمر على المجانية بعد التجربة.",
      teamTag: "للفرق",
      plans: [
        { type: "freelancer", name: "مستقل", unit: "شهرياً", line: "3 علامات نشطة، عضو واحد، و20 جيجابايت.", cta: { label: "جرّب باقة المستقل", href: "/start?type=freelancer" } },
        { type: "studio", name: "استوديو", unit: "شهرياً", line: "10 علامات نشطة، 5 أعضاء، و100 جيجابايت.", cta: { label: "جرّب باقة الاستوديو", href: "/start?type=studio" } },
        { type: "company", name: "شركة", unit: "لكل علامة", line: "5 محرّرين، ومشاهدون بلا حد، وفحص النبرة.", cta: { label: "جرّب باقة الشركة", href: "/start?type=company" } },
      ],
      free: "ابدأ بعلامة واحدة مجاناً، وجرّب كل التفاصيل قبل الاشتراك.",
      compare: { label: "قارن الباقات", href: "/pricing" },
    },
    founder: {
      title: "لماذا بنينا ماركيوس؟",
      body: "بعد تسليم الهوية تبدأ أسئلة جديدة. أي شعار نستخدم هنا؟ وكيف نكتب هذه الرسالة؟ بنينا ماركيوس حتى تظل قرارات العلامة في متناول من يطبّقها.",
      author: "عبدالله سعيدان، مؤسس ماركيوس",
    },
    faq: {
      title: "أسئلة شائعة",
      items: [
        { q: "هل أحتاج إلى استوديو؟", a: "تقدر تبدأ بنفسك أو تتعاون مع استوديو." },
        { q: "عندي هوية جاهزة، هل أعيد بناءها؟", a: "استخدم ملفاتك الحالية وأضف قواعد استخدامها." },
        { q: "هل أحتاج استراتيجية مكتملة؟", a: "ابدأ بما تعرفه وراجع الأسئلة المتبقية مع نبيه." },
        { q: "هل يصمّم شعاري؟", a: "تستخدم شعارك المعتمد في النماذج." },
        { q: "هل يعتمد المسودات؟", a: "أنت تختار ما يُضاف إلى الاستراتيجية." },
        { q: "هل يرى العميل ملاحظاتي؟", a: "راجع ما تشاركه معه. اقتراحات نبيه أثناء العمل مخصصة لك." },
        { q: "هل يدعم العربية؟", a: "نعم، مع اتجاه كتابة مستقل لكل لغة." },
        { q: "هل يمكن لأداتي تعديل العلامة عبر MCP؟", a: "الربط للقراءة فقط حالياً." },
        { q: "هل أقدر أسلّم مشروعي للعميل؟", a: "يساعدك فريقنا في نقل الملكية خلال التجربة الخاصة." },
        { q: "هل أحتاج بطاقة؟", a: "تبدأ التجربة دون بطاقة." },
        { q: "ماذا يحدث بعد 14 يوماً؟", a: "تنتقل إلى المجانية إذا لم تشترك." },
        { q: "هل أدفع عن كل مشاهد؟", a: "باقة الشركة المدفوعة تشمل مشاهدين بلا حد." },
      ],
    },
    final: {
      title: "ابدأ بعلامتك أو بمشروع عميلك.",
      primary: { label: "أصمّم لعملائي", href: "/start?type=studio" },
      secondary: { label: "أدير علامة شركتي", href: "/start?type=company" },
    },
  },
  en: {
    hero: {
      title: "Nabeeh knows your brand.",
      line: "Markyos brings your brand strategy, identity and voice together. Its AI assistant helps you review ideas, check content and make everyday brand decisions in Arabic and English.",
      primary: { label: "I build brands for clients", href: "/start?type=studio" },
      secondary: { label: "I manage my company's brand", href: "/start?type=company" },
      reassurance: "Try Markyos free for 14 days. No credit card required.",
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
      title: "Which version of the brand is everyone using?",
      line: "Sales has last year’s deck. Marketing has the latest campaign. Support has a customer waiting for an answer. A brand decision only helps if people can find it when they need it.",
      cards: [
        {
          title: "Working on client brands?",
          body: "See who owes you an answer and which guide is ready for review. Start with one client and run your first brief analysis for free.",
          primary: { label: "I work solo", href: "/solutions/freelancers" },
          secondary: { label: "I run a studio", href: "/solutions/studios" },
        },
        {
          title: "Already have a brand to manage?",
          body: "Bring your existing guidelines or work through the essentials with Nabeeh. Give marketing and support the same starting point for their next draft.",
          primary: { label: "Set up your company brand", href: "/solutions/companies" },
        },
      ],
    },
    discover: {
      link: { label: "Compare workflows", href: "/compare" },
      secondaryLink: { label: "View roadmap", href: "/roadmap" },
      eyebrow: "The workflow",
      title: "Follow a decision from brief to brand guide",
      lineStrong: "Start with a client’s answer.",
      line: "See what Nabeeh thinks is missing, review the draft and give the team a guide they can use long after launch.",
      timeline: {
        weeks: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
        bars: ["Discovery form", "Brief analysis", "Strategy hub"],
      },
      workflowCard: {
        title: "Know where every project stands",
        body: "Track every brand project from the first client conversation to the final handoff. See what needs your attention and what comes next.",
        captureId: "S02",
        link: { label: "Explore the workflow", href: "/solutions/client-projects" },
      },
      bilingualCard: {
        title: "Give each language room to sound natural",
        body: "An English support reply might say “We’ll look into it for you.” In Gulf Arabic, «أبشر، نتابع طلبك» can carry the same reassurance. Keep both examples in your guide.",
        link: { label: "Explore bilingual guidelines", href: "/platform/arabic" },
        cells: [
          { label: "العربية", value: "أبشر، نتابع طلبك.", latin: "English", latinValue: "We'll look into it for you." },
          { label: "القاعدة", value: "واضحة، طبيعية.", latin: "Rule", latinValue: "Clear, natural." },
        ],
      },
      features: [
        { title: "Discovery and analysis", body: "No-account client forms and a ten-part brief report." },
        { title: "Call notes", body: "Add call context straight alongside client answers." },
        { title: "Leadership alignment", body: "Compare leadership answers before settling on wording." },
        { title: "Source beside draft", body: "Every suggestion links back to the answer behind it." },
      ],
    },
    nabeeh: {
      eyebrow: "Nabeeh, your brand assistant",
      title: "Give your team a second opinion",
      lineStrong: "Ask whether a reply sounds right for a delayed order. Nabeeh checks the draft against your voice guidelines and explains what to change.",
      link: { label: "Meet Nabeeh", href: "/platform/nabeeh" },
      control: {
        title: "You make the call.",
        body: "Nabeeh shows the reason behind each suggestion and the source it drew on. Accept it, edit it or leave it out.",
      },
      listLabel: "Where Nabeeh & MCP work",
      companiesTag: "Companies",
      rows: [
        { name: "Discovery and brief analysis", does: "Organizes the brief into ten sections and flags gaps", href: "/solutions/discovery" },
        { name: "Strategy hub", does: "Turns answers into drafts tied to their source", href: "/platform/strategy-hub" },
        { name: "Guideline sites", does: "Builds bilingual guidance beside approved assets", href: "/solutions/guideline-sites" },
        { name: "AI connections (MCP)", does: "Lets compatible AI tools read approved terms", href: "/platform/mcp" },
        { name: "Voice checker", does: "Scores drafts against your voice with clear reasons", companies: true, href: "/solutions/tone-checker" },
        { name: "Ask the Brand", does: "Answers teammates straight from the approved hub", companies: true, href: "/solutions/brand-hub" },
      ],
      mcpCard: {
        title: "Bring your brand into the tools you already use",
        body: "Connect ChatGPT or Claude to Markyos through MCP so it can look up your approved terms and voice guidelines while you work. The connection is read-only and included on paid plans.",
        captureId: "G1",
        link: { label: "See how to connect", href: "/platform/mcp" },
      },
      voiceCard: {
        title: "What does “be specific” sound like?",
        body: "“Your order is on its way” leaves the customer guessing. If delivery is confirmed, try “Sorry for the delay. Your order will arrive tomorrow.” See which rule prompted the edit.",
        beforeLabel: "Before",
        beforeText: "\"Your order is on its way.\"",
        afterLabel: "On-brand",
        afterText: "\"Sorry for the delay. Your order will arrive tomorrow.\"",
        link: { label: "Check a draft", href: "/solutions/tone-checker" },
      },
    },
    build: {
      eyebrow: "One source of truth",
      title: "Keep the guide in sync with the files",
      lineStrong: "Replace a logo in the asset library and every guide section that references it shows the new version.",
      line: "Your team finds the approved logo and the right terms in one place, without digging through chat history.",
      link: { label: "Explore Markyos", href: "/platform" },
      guide: {
        domain: "nakhla.markyos.com",
        tabs: ["Strategy", "Logos", "Type", "Guide"],
        badge: "Live hub",
        brand: "Nakhla",
        asset: { library: "Asset library", name: "Primary logo", action: "Replace", updated: "Guide updated" },
      },
      features: [
        { title: "Asset library", body: "Primary, monochrome and reversed versions together." },
        { title: "Guideline sites", body: "Eight looks and 16 sections in both languages." },
        { title: "Mockup builder", body: "Place your approved logo into realistic scenes." },
        { title: "Client handoff", body: "Hand over the guide and files together." },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Start with a real project",
      line: "Try a paid plan for 14 days without a card. Stay on Free if you don’t subscribe.",
      teamTag: "For teams",
      plans: [
        { type: "freelancer", name: "Freelancer", unit: "a month", line: "Three active brands, one seat and 20 GB.", cta: { label: "Try Freelancer", href: "/start?type=freelancer" } },
        { type: "studio", name: "Studio", unit: "a month", line: "Ten active brands, five seats and 100 GB.", cta: { label: "Try Studio", href: "/start?type=studio" } },
        { type: "company", name: "Company", unit: "per brand", line: "Five editors, unlimited viewers and voice checker.", cta: { label: "Try Company", href: "/start?type=company" } },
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
        { q: "Do I need a studio?", a: "You can set things up yourself or work with a studio." },
        { q: "Can I bring an existing identity?", a: "Yes. Add your files and document how to use them." },
        { q: "Do I need a finished strategy?", a: "Start with what you know and work through the gaps with Nabeeh." },
        { q: "Does it draw logos?", a: "Mockups use the logo you provide." },
        { q: "Who approves a strategy draft?", a: "You choose which suggestions to use." },
        { q: "Can clients see my working notes?", a: "Nabeeh’s coaching is for you. Review the material you choose to share." },
        { q: "Can we work in Arabic?", a: "Yes. Arabic and English each have their own reading direction." },
        { q: "Can an external AI edit my brand?", a: "MCP currently allows reading only." },
        { q: "Can I transfer ownership?", a: "Our team assists with handoff during the private beta." },
        { q: "Do I need a card?", a: "You can start without one." },
        { q: "What happens after 14 days?", a: "Your account moves to Free unless you subscribe." },
        { q: "Do viewers cost extra?", a: "The paid Company plan includes unlimited viewers." },
      ],
    },
    final: {
      title: "Start with your brand or a client project.",
      primary: { label: "I build brands for clients", href: "/start?type=studio" },
      secondary: { label: "I manage my company's brand", href: "/start?type=company" },
    },
  },
};

import { currentPricingTeaser } from "../current-pricing.ts";
import type { DeepPartial, SiteCopy } from "../types";

/*
 * Pricing copy is driven live by content/current-pricing.ts and /billing/plans/.
 */

/*
 * Arabic copy — the primary edition.
 *
 * Transcribed from docs/copy/markyos_landing_page_copy_ar.md, which is not a
 * translation of the English document: it is the homepage written in Arabic,
 * with the same argument and the same section numbers, transcreated rather
 * than translated. Arabic is the language the site is published in — see
 * src/lib/i18n/locales.ts, where it is the default locale and therefore the one
 * served from the root.
 *
 * ── Why this file is still "overrides" ────────────────────────────────────
 *
 * Because the merge direction has not changed: content/ar/index.ts layers
 * this over the English in content/en/index.ts, so any key not written here
 * falls back rather than rendering blank. That mattered when most of the page
 * was still English; it now covers the whole homepage, and what it buys is a
 * build that cannot produce an empty section if a key is ever added to the
 * contract and only filled in one language.
 *
 * `npm run check:locales` prints what is still English. Run it after touching
 * the copy contract.
 *
 * Two rules for editing:
 *
 *   - **Transcreate, do not translate.** §0.2 of the source sets the
 *     register: Modern Standard Arabic, contemporary and conversational, with
 *     short sentences and the same rhythm as the English. Western digits.
 *     «» for quotation marks. PDF, Figma, PayPal and file names stay in Latin
 *     script, because that is how Arabic-speaking designers write them.
 *   - **Arabic is never an afterthought.** A line that reads as translated
 *     undermines the one claim the whole product rests on, on the page making
 *     that claim.
 *
 * Open [CONFIRM]s from the source, all in docs/BEFORE-PUBLISH.md: the Arabic
 * spelling of the brand name and of the founder's name, "no card needed" on
 * the free plans, and every price.
 */

export const overrides: DeepPartial<SiteCopy> = {
  // §7 of the Arabic source document, which specifies these four separately
  // from the English — the share title is the hero headline, not the page
  // title, because a link preview is read on its own.
  meta: {
    title: "ماركيوس · منصة إدارة البراند بالعربية والإنجليزية",
    description: "اجمع استراتيجية براندك وهويته وملفاته في مكان واحد، ويجيب المساعد نبيه فريقك منها. جرّب 14 يوماً مجاناً، دون بطاقة.",
    ogTitle: "براندك في مكان واحد، وفريقك كله يعمل منه.",
    ogDescription: "اجمع استراتيجية براندك وهويته وملفاته في مكان واحد، ويجيب المساعد نبيه فريقك منها. جرّب 14 يوماً مجاناً، دون بطاقة.",
  },

  // §0.4. Resolved per locale from src/lib/status.ts, so a feature that ships
  // stops being chipped in both languages on the same day.
  chips: {
    comingSoon: "قريباً",
    arrivingSoon: "يصل قريباً",
  },

  /*
   * The header, in full.
   *
   * Transcribed from markyos_solutions_menu.md §2.2, which supplies the
   * Solutions menu in Arabic as the primary version rather than as a
   * translation of §2.3. The whole `items` array is given because deepMerge
   * replaces arrays rather than merging them element-wise — a translated menu
   * is a different menu, not four patches (see lib/i18n/merge.ts).
   *
   * The Resources labels come from the Arabic copy document's footer table,
   * which is where those four already had approved Arabic.
   */
  /*
   * The chrome, copy v6 (9 Dec 2026): the menus, and the footer in the
   * reference's five columns. Platform lists the thirteen feature pages by
   * stage, with Nabeeh as the side card; Solutions is the three audiences.
   */
  nav: {
    items: [
      {
        label: "الحلول",
        href: "/solutions",
        grouping: "audience",
        groups: [
          {
            heading: "لمن تبني البراند",
            line: "",
            items: [
              {
                title: "للاستوديوهات",
                line: "نظّم مشاريع الفريق وسلّمها لعملائك.",
                href: "/solutions/studios",
                icon: "layers",
              },
              {
                title: "للمستقلين",
                line: "حوّل إجابات عميلك إلى اتجاه واضح للتصميم.",
                href: "/solutions/freelancers",
                icon: "user",
              },
              {
                title: "للشركات",
                line: "ساعد فريقك على استخدام البراند كل يوم.",
                href: "/solutions/companies",
                icon: "building",
              },
            ],
          },
          {
            heading: "مسارات العمل",
            line: "",
            items: [
              {
                title: "الاكتشاف وتحليل الموجز",
                line: "أسئلة أدق وتحليل ذكي قبل بدء التصميم.",
                href: "/solutions/discovery",
                icon: "form",
              },
              {
                title: "مواقع أدلة الهوية",
                line: "دليل تفاعلي يربط القواعد بالملفات المعتمدة.",
                href: "/solutions/guideline-sites",
                icon: "book",
              },
              {
                title: "توافق القيادة",
                line: "قارن إجابات المسؤولين قبل اعتماد الصياغة.",
                href: "/solutions/leadership-alignment",
                icon: "users",
              },
            ],
          },
          {
            heading: "استكشف الحلول",
            line: "",
            items: [
              {
                icon: "grid",
                title: "كل الحلول",
                line: "اختر المسار الذي يناسب فريقك",
                href: "/solutions",
              },
              {
                icon: "exchange",
                title: "تسليم البراند",
                line: "سلّم الدليل والملفات لعميلك معاً",
                href: "/solutions/client-handoff",
              },
              {
                icon: "languages",
                title: "العربية والإنجليزية",
                line: "براند واحد بصوت طبيعي في كل لغة",
                href: "/platform/arabic",
              },
            ],
          },
        ],
      },
      {
        label: "المنصة",
        href: "/platform",
        grouping: "audience",
        featured: {
          kind: "nabeeh",
          eyebrow: "مساعدك وخبير البراند",
          title: "المساعد نبيه",
          line: "مساعدك الشخصي الذكي الذي يعرف تفاصيل براندك.",
          href: "/platform/nabeeh",
        },
        groups: [
          {
            heading: "الأساسيات",
            line: "",
            items: [
              {
                title: "استراتيجية البراند",
                line: "دوّن التموضع والجمهور كمرجع لكل قرار.",
                href: "/platform/strategy-hub",
                icon: "bullseye",
              },
              {
                title: "مكتبة الأصول",
                line: "ملفات معتمدة ومرتبطة بأقسام الدليل.",
                href: "/platform/assets",
                icon: "folderOpen",
              },
              {
                title: "الهوية البصرية",
                line: "اختبر الألوان وانسجام الخط العربي والإنجليزي.",
                href: "/platform/visual-identity",
                icon: "palette",
              },
            ],
          },
          {
            heading: "الذكاء والربط",
            line: "",
            items: [
              {
                title: "فحص النبرة",
                line: "راجع النصوص على صوت براندك مع سبب كل ملاحظة.",
                href: "/solutions/tone-checker",
                icon: "check",
              },
              {
                title: "ربط أدوات الذكاء الاصطناعي",
                line: "أدواتك تقرأ براندك عبر MCP، وتقترح وأنت تقرر.",
                href: "/platform/mcp",
                icon: "sync",
              },
              {
                title: "نماذج التطبيق",
                line: "شاهد شعارك المعتمد على مشاهد واقعية.",
                href: "/platform/mockup-builder",
                icon: "image",
              },
            ],
          },
          {
            heading: "حول المنصة",
            line: "",
            items: [
              {
                icon: "layers",
                title: "كل المزايا",
                line: "استكشف كل ما تقدمه المنصة",
                href: "/platform",
              },
              {
                icon: "languages",
                title: "العربية والإنجليزية",
                line: "اتجاه كتابة مستقل لكل لغة",
                href: "/platform/arabic",
              },
              {
                icon: "shieldAlt",
                title: "الأمان والصلاحيات",
                line: "راجع من يستطيع الوصول لبراندك",
                href: "/security",
              },
            ],
          },
        ],
      },
      {
        label: "الأسعار",
        href: "/pricing",
      },
      {
        label: "الموارد",
        href: "/resources",
        grouping: "audience",
        featured: {
          kind: "colors",
          eyebrow: "أدوات ماركيوس",
          title: "مولّد ألوان البراند",
          line: "نسّق ألوان هويتك وافحص تباينها وصدّر اللوحة.",
          href: "/tools/colors",
          badge: "مجاني",
        },
        groups: [
          {
            heading: "تعلّم وطبّق",
            line: "",
            items: [
              {
                title: "المدونة",
                line: "من كواليس إدارة البراندات والقرارات التصميمية.",
                href: "/blog",
                icon: "penSquare",
              },
              {
                title: "الأدلة",
                line: "خطوات عملية تقدر تطبّقها على مشروعك.",
                href: "/guides",
                icon: "book",
              },
            ],
          },
          {
            heading: "قارن واسأل",
            line: "",
            items: [
              {
                title: "المقارنات",
                line: "ما الذي تحتاجه بعد حفظ الملفات؟",
                href: "/compare",
                icon: "sliders",
              },
              {
                title: "مركز المساعدة",
                line: "ابحث باسم الخاصية أو الخطوة التي تعمل عليها.",
                href: "/help",
                icon: "help",
              },
            ],
          },
          {
            heading: "ماركيوس",
            line: "",
            items: [
              {
                icon: "info",
                title: "عن ماركيوس",
                line: "لماذا بنينا المنصة بالعربية والإنجليزية",
                href: "/about",
              },
              {
                icon: "chartLine",
                title: "خطط التطوير",
                line: "ما المتاح اليوم وما نعمل عليه",
                href: "/roadmap",
              },
              {
                icon: "envelope",
                title: "تواصل معنا",
                line: "اسألنا أو اقترح تحسيناً",
                href: "/contact",
              },
            ],
          },
        ],
      },
    ],
    login: "تسجيل الدخول",
    startFree: "ابدأ مجاناً",
    languageLabel: "لغة الموقع",
    menuLabel: "القائمة",
    skipToContent: "تخطّ إلى المحتوى",
  },

  footer: {
    columns: [
      {
        heading: "المنصة",
        links: [
          { label: "نظرة عامة", href: "/platform" },
          { label: "المساعد نبيه", href: "/platform/nabeeh" },
          { label: "استراتيجية البراند", href: "/platform/strategy-hub" },
          { label: "مكتبة الأصول", href: "/platform/assets" },
          { label: "فحص النبرة", href: "/solutions/tone-checker" },
          { label: "ربط أدوات الذكاء الاصطناعي", href: "/platform/mcp" },
        ],
      },
      {
        heading: "الحلول",
        links: [
          { label: "للاستوديوهات", href: "/solutions/studios" },
          { label: "للمستقلين", href: "/solutions/freelancers" },
          { label: "للشركات", href: "/solutions/companies" },
          { label: "الأسعار", href: "/pricing" },
        ],
      },
      {
        heading: "الموارد",
        links: [
          { label: "المدونة", href: "/blog" },
          { label: "مولّد ألوان البراند", href: "/tools/colors" },
          { label: "الأدلة", href: "/guides" },
          { label: "المقارنات", href: "/compare" },
          { label: "مركز المساعدة", href: "/help" },
        ],
      },
      {
        heading: "الشركة",
        links: [
          { label: "عن ماركيوس", href: "/about" },
          { label: "تواصل معنا", href: "/contact" },
          { label: "خطط التطوير", href: "/roadmap" },
        ],
      },
    ],
    line: "براندك في مكان واحد، باللغتين.",
    legalHeading: "قانوني",
    legal: [
      { label: "الخصوصية", href: "/privacy" },
      { label: "الشروط", href: "/terms" },
      { label: "الأمان", href: "/security" },
      { label: "إعدادات ملفات الارتباط", href: "/cookies" },
    ],
    copyright: "© 2027 ماركيوس",
  },

  announcement: {
    live: {
      text: "جديد: ماركيوس متاح الآن. ابدأ مجاناً، استوديو كنت أو شركة.",
      cta: { label: "اكتشف الجديد", href: "/whats-new" },
    },
    beta: {
      text: "البرنامج التجريبي الخاص مفتوح لـ 25 استوديو و15 شركة في الخليج وجنوب شرق آسيا.",
      cta: { label: "قدّم طلبك", href: "/start" },
    },
  },

  home: {
    hero: {
      eyebrow: "مركز البراند، بالعربية والإنجليزية",
      headline: "الاستوديو يبنيها،",
      headlineAccent: "والشركة تُحْيِيها.",
      subheadline:
        "من أول سؤال للعميل إلى آخر منشور للشركة، براندك في مكان واحد باللغتين، ومعه نبيه مرشداً في كل خطوة.",
      studioCta: { label: "أصمّم هويات لعملائي", href: "/start?type=studio" },
      companyCta: { label: "أدير براند شركتي", href: "/start?type=company" },
      microcopy: "جرّب 14 يوماً مجاناً، دون بطاقة دفع.",
      scene: {
        elements: ["الشعار", "الألوان", "الخطوط", "النبرة", "لوحة الإلهام", "الاستراتيجية", "الأيقونات"],
        templatesLabel: "ثلاثة قوالب جاهزة لموقع الإرشادات",
      },
      beta: {
        studioCta: { label: "قدّم طلب انضمام استوديوك", href: "/start?type=studio" },
        companyCta: { label: "قدّم طلب انضمام شركتك", href: "/start?type=company" },
        microcopy:
          "25 مكاناً للاستوديوهات و15 للشركات. مجاناً طوال الفترة التجريبية، وسعرك التجريبي ثابت لمدة 12 شهراً.",
      },
    },

    proofStrip: {
      facts: [
        "7 أدوات في منصة واحدة",
        "العربية والإنجليزية من أول سطر",
        "موقع دليل يبني نفسه في دقائق",
        "التحليل الذكي الأول مجاناً",
      ],
    },

    productGlimpse: {
      headline: "براند واحد. في كل مكان يحتاج أن يكون فيه.",
      body: [
        "إجابات الاستبيان تتحول إلى استراتيجية. والاستراتيجية مع الملفات النهائية تتحول إلى موقع دليل هوية. والموقع يصبح المركز الذي يفتحه فريق عميلك كل يوم.",
        "لا نسخ ولا لصق في أي خطوة، لذلك لا شيء يتقادم.",
      ],
      flow: [
        { name: "الاستبيان", line: "أسئلة باللغتين، يجيب عنها عميلك دون حساب" },
        { name: "الاستراتيجية", line: "مسودات من التحليل، تقبل منها ما يفيدك" },
        { name: "الدليل", line: "موقع يبني نفسه من ملفات المشروع" },
        { name: "المركز", line: "يفتحه فريق عميلك كل يوم" },
      ],
    },

    problem: {
      eyebrow: "كيف يُبنى البراند اليوم",
      headline: "البراندات لا تموت، بل تتوه.",
      lead: "خمس محطات، وخمس أدوات منفصلة، وملفات تضيع بينها.",
      stationColumns: { station: "المحطة", tool: "الأداة المعتادة", what: "ما يحدث فعلاً" },
      stations: [
        {
          station: "الاكتشاف",
          tool: "Google Forms · Typeform",
          what: "تنسخ الإجابات يدوياً إلى ملف آخر.",
          icon: "form",
        },
        {
          station: "الاستراتيجية",
          tool: "Word · Notion · PowerPoint",
          what: "تُعرض في اجتماع، ثم تنام في مجلد.",
          icon: "fileAlt",
        },
        {
          station: "الملفات",
          tool: "Google Drive · Dropbox",
          what: "«logo_final_2_new.png» وخمس نسخ متشابهة.",
          icon: "folder",
        },
        {
          station: "التسليم",
          tool: "WeTransfer",
          what: "ينتهي الرابط، وتنتهي العلاقة معه.",
          icon: "package",
        },
        {
          station: "الكتابة اليومية",
          tool: "ChatGPT · Grammarly",
          what: "يكتب بثقة، لكن بغير صوت براندك.",
          icon: "commentDots",
        },
      ],
      body: [
        "البراند يضيع في المسافات بين الأدوات: المبيعات تستخدم شعاراً قديماً، والعربية تبتعد عن الإنجليزية، وكل سؤال ينتهي على مكتب واحد.",
        "لم يخطئ أحد. كل ما في الأمر أن البراند لم يكن له بيت. وهذا ما نسمّيه تآكل البراند.",
      ],
      cards: [
        {
          headline: "فريق المبيعات يستخدم الشعار القديم.",
          line: "عرض المبيعات · الشريحة 4",
        },
        {
          headline: "النسخة العربية تقول ما لم تقله الإنجليزية.",
          line: "تخفيضات الصيف، حتى 30%",
        },
        {
          headline: "كل سؤال عن البراند ينتهي على مكتب شخص واحد.",
          line: "أين آخر نسخة من الشعار؟",
        },
      ],
      transition: "لم يخطئ أحد. كل ما في الأمر أن البراند لم يكن له بيت.",
    },

    shift: {
      headline: "البراند ليس ملفاً. إنه مكان.",
      body: [
        "مكان يكون فيه الشعار هو الصحيح دائماً. تقف فيه الاستراتيجية ونبرة الصوت بجانب الملفات التي تشرحها. تُكتب فيه العربية والإنجليزية معاً، لا واحدة بعد الأخرى. ويجد فيه أي موظف الإجابة دون أن يسأل أحداً.",
        "هذا المكان هو ماركيوس. يبنيه الاستوديو، وتديره الشركة.",
      ],
      cta: { label: "اكتشف كيف يعمل لك", href: "#choose-path" },
    },

    choosePath: {
      headline: "ثلاثة طرق. وبراند واحد.",
      youGetLabel: "تبدأ بـ",
      studio: {
        label: "للاستوديوهات والوكالات",
        who: "كل عملائك في لوحة واحدة.",
        headline: "أدِر مشاريع عملائك من الاستبيان حتى التسليم، واعرف مرحلة كل مشروع بنظرة.",
        youGet: "الاستبيان، التحليل الذكي، ولوحة الاستوديو.",
        cta: { label: "أصمّم هويات لعملائي", href: "/start?type=studio" },
      },
      company: {
        label: "للشركات",
        who: "شركتك كلها بصوت واحد.",
        headline: "يجد فريقك الشعار الصحيح وحده، ويسأل البراند، ويكتب بصوته في كل قناة.",
        youGet: "مركز البراند، فحص النبرة، و«اسأل براندك».",
        cta: { label: "أدير براند شركتي", href: "/start?type=company" },
      },
      freelancer: {
        label: "للمستقلين",
        who: "اعمل وحدك، واظهر كفريق.",
        headline: "استبيان احترافي، وتحليل يلتقط ما فاتك، وموقع دليل يُبنى في دقائق.",
        youGet: "التحليل الذكي، موقع الدليل، والتسليم.",
        cta: { label: "ابدأ مستقلاً", href: "/start?type=freelancer" },
      },
      closing:
        "يبنيه الاستوديو، وتديره الشركة. وينتقل البراند كاملاً إلى مساحة العميل بضغطة واحدة.",
    },

    studioPath: {
      eyebrow: "للاستوديوهات",
      headline: "من أول سؤال إلى آخر تسليم. في مكان واحد.",
      subheadline:
        "كل خطوة تغذّي التي بعدها. تجاوز أي خطوة لا تحتاجها، أو ابدأ من المنتصف بهوية صمّمتها من قبل.",
      stepLabel: "الخطوة",
      steps: [
        {
          name: "الاكتشاف",
          feature: "question-library",
          headline: "أرسل استبياناً سيُكمله عميلك فعلاً.",
          body: "استبيانات اكتشاف بالعربية والإنجليزية، يجيب عنها عميلك من رابطه الخاص وباللغة التي يختارها، دون أن يُنشئ حساباً. ابدأ من قالب لبراند جديد، أو إعادة تصميم، أو براند فرعي، ثم أضف الأسئلة واحذفها وأعد ترتيبها من مكتبة كتبها استراتيجي براندات، لا أداة ترجمة. والصق ملاحظات مكالمتك أيضاً، حتى لا يضيع شيء مما قيل في Zoom.",
          smallPrint: "الاستبيانات والإجابات مجانية وبلا حدود في كل الخطط.",
        },
        {
          name: "التحليل",
          feature: "brief-analysis",
          headline: "احصل على قراءة خبير استراتيجي للإجابات. والتحليل الأول مجاني.",
          body: "يقرأ ماركيوس الاستبيان وملاحظات مكالمتك، ويقدّم لك تقريراً منظّماً: الأهداف، والجمهور، والمنافسون، وملامح الشخصية، ثم الأمرين اللذين قد يفوتان مصمماً مبتدئاً: التناقضات في كلام العميل، والأسئلة التي ما زال عليك أن تطرحها. ويختم باتجاهين أو ثلاثة اتجاهات استراتيجية يمكن أن يسلكها البراند. وكل نتيجة تصلك مسودةً، تقبل منها ما يفيدك، ولا يدخل شيء إلى الاستراتيجية دون موافقتك.",
          smallPrint:
            "تحليل مجاني واحد في كل مشروع، وفي كل الخطط. وإعادة التحليل ضمن حدّ خطتك الشهري.",
        },
        {
          name: "الاستراتيجية",
          headline: "اكتب الاستراتيجية حيث سيعيش البراند.",
          body: "الرؤية، والرسالة، والغاية، والتموضع، والشخصيات المستهدفة، وسمات الصوت، والقيم، والمنافسون، باللغتين. اقبل ما يناسبك من مسودات التحليل، واكتب الباقي بنفسك، لتنتقل الاستراتيجية مباشرة إلى موقع دليل الهوية لاحقاً. تعمل على الهوية البصرية فقط؟ تجاوز هذه الخطوة.",
        },
        {
          name: "الاستكشاف",
          headline: "اكتشف الاتجاه مع عميلك، لا نيابةً عنه.",
          body: "اجمع مراجعك على لوحة الإلهام، ويستخرج ماركيوس لوحة الألوان من البكسلات الحقيقية في صورك. جمّعها، واستبعد ما لا يلزم، وأرِ عميلك اتجاهاً يستطيع أن يتفاعل معه.",
          coming: {
            feature: "art-direction",
            headline: "التوجيه الفني الذكي.",
            body: "يقرأ نبيه لوحتك، فيحوّلها إلى كلمات للمزاج العام، ومنطق لاختيار الألوان، وثنائيات خطوط عربية ولاتينية.",
          },
        },
        {
          name: "التصميم",
          headline: "صمّم كما اعتدت، بالأدوات التي تحبها.",
          body: "ماركيوس ليس أداة تصميم، ولا يريد أن يكون. صمّم الهوية في Figma أو Illustrator أو أي أداة تفضّلها. وكل ما تحتاجه لتصمّم جيداً، من الاستبيان والتحليل إلى الاستراتيجية واللوحات، على بُعد نقرة.",
        },
        {
          name: "استلام الملفات",
          feature: "brand-kit-intake",
          headline: "اسحب الملف المضغوط. والباقي علينا.",
          body: "أفلِت المجلد النهائي، ويفتحه ماركيوس داخل متصفحك: يجد الشعارات ويخمّن أيّها الرئيسي والأيقونة وأحادي اللون والمعكوس، ويجمع الخطوط في عائلات ويتحقق أيّها يدعم العربية، ويستخرج الألوان، ويرتّب الباقي. ثم يعرض عليك شاشة واحدة: «وجدنا 6 ملفات شعار، وعائلتَي خطوط، و9 ألوان»، لتؤكد وتنتقل.",
        },
        {
          name: "البناء",
          feature: "auto-compose",
          headline: "موقع دليل هويتك، جاهز ببضع نقرات.",
          body: "اختر واحداً من 8 تصاميم، ويبني ماركيوس الموقع مما يحتويه المشروع: نظام الشعار مع المساحة الآمنة وأمثلة الاستخدام الخاطئ، وقسم الألوان مع فحص التباين، والخطوط بالعربية واللاتينية، والصور، والاستراتيجية التي اعتمدتها. ستة عشر قسماً تبني نفسها بنفسها متى توفرت بياناتها. ثم عدّل ما تشاء، مع 19 تخطيطاً ومحرّر كامل، على الحاسوب والجهاز اللوحي والجوال.",
        },
        {
          name: "التسليم",
          feature: "handoff",
          headline: "سلّمها تسليماً يليق بقيمتها.",
          body: "ادعُ عميلك، ويصبح المركز ملكه: موقع برانده الخاص، حيّ وقابل للتعديل، وبحسابه هو. وتبقى أنت محرّراً في فريقه، وينتقل البراند إلى حسابه وخطته. لا ملف مضغوط. ولا «final_FINAL_v3.pdf». براند يستطيع عميلك أن يستخدمه فعلاً.",
        },
      ],
      cta: { label: "ابدأ مشروعك الأول مجاناً", href: "/start?type=studio" },
    },

    handoffLoop: {
      feature: "handoff",
      headline: "ابنِ الهوية. سلّمها. وأبقِها حيّة.",
      body: [
        "ابنِ الاستراتيجية والهوية والدليل مجاناً، وانشر موقع دليلك الأول مجاناً مع الشارة. وكل براند آخر تشاركه يحتاج اشتراكاً شهرياً يُسعَّر حسب نوع حساب مالكه.",
        "سلّمه، فيملكه عميلك مع اشتراكه. وتبقى أنت محرّراً في فريقه، فيحافظ البراند على مستواك بعد الإطلاق.",
      ],
      strip: [
        { label: "أنت تبني", line: "البراند، والاستراتيجية، والمركز" },
        { label: "هم يملكون", line: "مركز براند حيّاً يحمل اسمهم" },
        { label: "أنت تبقى", line: "في الفريق، محرّراً" },
      ],
      cta: { label: "أصمّم هويات لعملائي", href: "/start?type=studio" },
    },

    company: {
      eyebrow: "للشركات",
      headline: "شركتك كلها على هوية واحدة. باللغتين.",
      subheadline:
        "يجمع ماركيوس استراتيجيتك وأصولك وصوت براندك في مركز واحد، ويساعد الجميع على استخدامها كما يجب، فتتوقف عن أن تكون مكتب الاستعلامات الوحيد للبراند.",
      partLabel: "الجزء",
      parts: [
        {
          name: "ابدأ بطريقتك",
          headline: "ابدأ من حيث يقف براندك اليوم.",
          table: [
            {
              condition: "ملفات الهوية، وربما ملف PDF قديم",
              action: "استورد. أفلِت الملفات، ويبني ماركيوس المركز منها",
            },
            {
              condition: "شعار وألوان، لكن لا شيء مكتوب",
              action:
                "حدّد. أرسل استبياناً قصيراً لقيادات الشركة، ودع ماركيوس يُريك أين يتفقون وأين يختلفون",
            },
            {
              condition: "لا شيء بعد",
              action: "أحضِر الاستوديو. ادعُ الاستوديو الذي تعمل معه، أو ابدأ مع استوديو جديد",
            },
          ],
        },
        {
          name: "وحّد رؤية القيادة",
          feature: "stakeholder-workshop",
          headline: "اكتشف ما تعتقده قيادتك فعلاً عن براندك.",
          body: [
            "أرسل أسئلة البراند نفسها إلى الرئيس التنفيذي، والمبيعات، والتسويق، وخدمة العملاء. يجيب كل شخص وحده، بالعربية أو الإنجليزية. ثم يقارن ماركيوس الإجابات ويُريك أين تتفق القيادة، وأين تختلف («فاخر» عند الرئيس التنفيذي، و«في متناول الجميع» عند المبيعات)، وأيّ الأسئلة لم يستطع أحد الإجابة عنها.",
            "إنها أنفع صفحة ستحملها إلى اجتماع الإدارة القادم. والتحليل الأول مجاني.",
          ],
        },
        {
          name: "حدّد الصوت مرة واحدة",
          feature: "voice-profile",
          headline: "اكتب كيف يتحدث براندك، ليتحدث الجميع بصوته.",
          body: [
            "حدّد من ثلاث إلى خمس سمات لصوت براندك («نحن كذا / لسنا كذا»)، وأضف أمثلة لمحتوى يمثّلها تماماً، وقرّر كيف يتغيّر الصوت بين وسائل التواصل، والبريد، والموقع، والإعلانات، وخدمة العملاء. واختر مستوى العربية لكل قناة (الفصحى، أو الخليجية، أو المصرية، أو الشامية)، والإنجليزية البريطانية أو الأمريكية، وهل يُسمح بالمزج بين اللغتين.",
            "ثم ابنِ قاموس مصطلحاتك: الكلمات المفضّلة، والكلمات الممنوعة، وأسماء المنتجات، والترجمة المعتمدة لكل منها في الاتجاهين.",
          ],
          coming: {
            feature: "department-playbooks",
            headline: "أدلّة الأقسام.",
            body: "لكل فريق صفحته الخاصة: مع من يتحدث، ورسائله الأساسية باللغتين، ومؤشر يجعل الصوت الرئيسي أدفأ قليلاً للموارد البشرية أو أدقّ قليلاً للمبيعات، دون أن يفقد ملامحه.",
          },
        },
        {
          name: "راجِع قبل أن تنشر",
          headline: "لفحص النبرة مساحته الخاصة في القسم التالي.",
        },
        {
          name: "أدخِل الجميع",
          feature: "company-free-plan",
          headline: "المحرّرون يغيّرون البراند. والبقية يستخدمونه مجاناً.",
          body: [
            "في الخطط المدفوعة، عدد المشاهدين غير محدود ومجاني. تستطيع شركتك كلها فتح المركز، وتنزيل الشعار الصحيح، ومراجعة كتاباتها بنفسها، دون أن تدفع مقابل كل موظف. وشارك الملفات المعتمدة مع وكالتك أو مطبعتك أو صحفي عبر رابط ينتهي في الموعد الذي تحدده.",
          ],
          coming: {
            feature: "ask-the-brand",
            headline: "اسأل براندك.",
            body: "مساعد جانبي يجيب عن أسئلة مثل «هل أستطيع وضع الشعار على خلفية حمراء؟» أو «ما عبارتنا التعريفية بالعربية؟» من مركزك أنت، مع رابط للصفحة المقصودة بالضبط. وإن لم يجد الإجابة في المركز يخبرك بذلك، ويضيف السؤال إلى قائمة الثغرات التي عليك سدّها.",
          },
        },
      ],
      cta: { label: "جهّز براندك مجاناً", href: "/start?type=company" },
    },

    toneChecker: {
      feature: "tone-checker",
      eyebrow: "فحص النبرة",
      headline: "هل يتحدث هذا النص بصوت براندك؟ اعرف خلال ثوانٍ. بالعربية والإنجليزية.",
      body: "الصق أي محتوى، واختر القناة، ويراجعه ماركيوس مقابل صوت براندك أنت، وقواعد قسمك، وقاموس مصطلحاتك. ليس إعداداً عاماً مثل «ودود» أو «رسمي». بل صوتك أنت.",
      outputHeading: "ما تحصل عليه",
      outputs: [
        { term: "درجة من 100", line: "مع وصف بكلمة: مطابق، أو قريب، أو بعيد عن الهوية" },
        { term: "درجة لكل سمة من سمات الصوت", line: "مع السبب في سطر واحد" },
        { term: "جمل مظلّلة", line: "مع القاعدة أو السمة التي تخالفها كل جملة" },
        { term: "مشكلات المصطلحات", line: "كلمة ممنوعة، أو اسم منتج تُرجم خطأً" },
        { term: "اختلاف مستوى العربية", line: "لهجة مصرية في قناة مضبوطة على الخليجية، مثلاً" },
      ],
      extrasHeading: "وأمران آخران",
      extras: [
        { term: "أعِد الصياغة بصوت براندك", line: "يبقى المعنى، ويُضبط الصوت." },
        {
          term: "ترجِم بصوت براندك",
          line: "من العربية إلى الإنجليزية وبالعكس، وفق قاموس مصطلحاتك ومستوى اللغة في كل قناة. صياغة جديدة، لا ترجمة حرفية.",
        },
      ],
      privacy:
        "نراجع نصّك، ولا نحتفظ به. نحفظ الدرجة لا الكلمات، إلا إن اخترت أنت حفظ النص (لمدة 30 يوماً).",
      comingHeading: "القادم للمدقّق",
      coming: [
        { feature: "chrome-extension", label: "مراجعة النص أينما تكتب، عبر إضافة Chrome" },
      ],
      cta: { label: "جرّب أول مراجعة مجاناً", href: "/start?type=company" },
    },

    pillars: {
      headline: "عدّلها مرة، تتغيّر في كل مكان.",
      body: "معظم أدوات البراندات تحتفظ بنُسخ: شعار في الدليل، وآخر في مجلد المبيعات، وثالث في عرض تقديمي. والنُّسخ تتباعد مع الوقت. أما ماركيوس فيحتفظ بنسخة واحدة من كل شيء ويعرضها حيث تلزم، فإذا تغيّر لون، تغيّرت معه كل صفحة تستخدمه.",
      pillars: [
        {
          name: "الأصول",
          headline: "كل ملف في بيت واحد",
          line: "الشعارات والخطوط والألوان والصور والمستندات، والنسخة الصحيحة دائماً في المقدمة.",
        },
        {
          name: "الدليل",
          headline: "القواعد في موقع حقيقي",
          line: "موقع دليل هوية يفتحه الناس فعلاً، مبنيّ من الأصول نفسها لا من نُسخ عنها.",
        },
        {
          name: "الاستراتيجية",
          headline: "الفكرة التي وراء كل شيء",
          line: "صفحات الاستراتيجية والأقسام تشير إلى الأصول والقواعد نفسها، فيقرأ كل فريق البراند نفسه.",
        },
      ],
    },

    bilingual: {
      eyebrow: "العربية والإنجليزية",
      headline: "من اليمين، ومن اليسار، دائماً في المسار.",
      body: "العربية هنا ليست إضافة لاحقة. بُني ماركيوس على اللغتين من أول سطر برمجي: واجهة تنعكس بالكامل، وأسئلة وقوالب مكتوبة أصلاً باللغتين دون ترجمة آلية.",
      points: [
        { term: "انعكاس كامل", line: "لكل تخطيط وقائمة وسهم" },
        { term: "شعار عربي ولاتيني", line: "لكل منهما خانته" },
        { term: "خطوط الكتابتين", line: "جنباً إلى جنب" },
        { term: "مستوى العربية", line: "مضبوط لكل قناة" },
        { term: "مصطلحات ثابتة", line: "في اللغتين" },
      ],
      lineEn: "Every asset. Every instruction. Both directions.",
      lineAr: "كل الأصول. كل الإرشادات. بالاتجاهين.",
      features: [
        { term: "انعكاس كامل", line: "لكل تخطيط وقائمة وسهم", icon: "layers" },
        { term: "شعار عربي ولاتيني", line: "لكل منهما خانته", icon: "copyright" },
        { term: "خطوط الكتابتين", line: "جنباً إلى جنب", icon: "font" },
        { term: "مستوى العربية", line: "مضبوط لكل قناة", icon: "comments" },
        { term: "مصطلحات ثابتة", line: "في اللغتين", icon: "book" },
      ],
      link: { label: "بُنيت بالعربية", href: "/platform/arabic" },
    },

    aiRules: {
      headline: "الذكاء الاصطناعي يكتب المسودة الأولى. والقرار لك.",
      body: "يستخدم ماركيوس الذكاء الاصطناعي حيث يوفّر عليك وقتاً حقيقياً: قراءة الاستبيان، ومقارنة إجابات القيادات، ومراجعة المحتوى مقابل صوت براندك. لكنه لا يملك الكلمة الأخيرة أبداً.",
      promises: [
        {
          term: "مسودات، لا قرارات",
          line: "كل ما ينتجه الذكاء الاصطناعي يصلك مسودةً مع مصادرها. ولا يتغير شيء في براندك حتى يقبله شخص.",
        },
        {
          term: "أعمالك الحقيقية فقط",
          line: "الذكاء الاصطناعي لا يرسم شعارك ولا يخترع حروف براندك. ملفاتك ملفاتك.",
        },
        {
          term: "كلماتك تبقى لك",
          line: "المحتوى الذي تراجعه لا يُحفظ إلا إن اخترت حفظه.",
        },
        {
          term: "لا فواتير مفاجئة",
          line: "لكل أداة ذكية حدّ شهري تراه أمامك. وإن نفد، تتوقف ويستأذنك. ولا يحاسبك على شيء من وراء ظهرك.",
        },
      ],
    },

    /*
     * v2 §03. The section's own words.
     *
     * Transcreated, not translated — "AI does the first draft. People make
     * the call." is two short sentences whose whole effect is the pivot
     * between them, and a literal Arabic rendering loses the pivot. «الذكاء
     * الاصطناعي يكتب المسودة. والقرار لك.» keeps it: same two beats, same
     * landing on the second.
     */
    ecosystem: {
      headline: "هنا مكانها،",
      headlineAccent: "وفي كل مكانٍ بيانها.",
      body:
        "ينمو البراند في مكان واحد دون تنقّل بين أدوات. الإجابات تصبح استراتيجية، والملفات تصبح دليلاً حيّاً، واللون الذي تعدّله مرة يتغيّر في كل صفحة.",
      tools: [
        { label: "استبيان", tool: "Google Forms", icon: "form" },
        { label: "استراتيجية", tool: "Word · Notion", icon: "fileAlt" },
        { label: "ملفات", tool: "Drive", icon: "folder" },
        { label: "تسليم", tool: "WeTransfer", icon: "package" },
        { label: "كتابة", tool: "ChatGPT", icon: "commentDots" },
      ],
      brainLabel: "نبيه",
      stages: [
        {
          name: "اصنع",
          what: "اكتشف البراند وابنِ دليله.",
          who: "الاستوديوهات والمستقلون",
          icon: "pencilRuler",
        },
        {
          name: "سلّم",
          what: "تنتقل كاملة إلى صاحبها.",
          who: "الاستوديو والعميل",
          icon: "key",
        },
        {
          name: "أدِر",
          what: "تعيش في كل ما تكتبه الشركة.",
          who: "الشركات",
          icon: "link",
        },
      ],
      closing: "مصدر واحد للحقيقة: لكل شعار ولون وقاعدة نسخة واحدة. ونبيه يقرأ منها.",
      link: { label: "كل المزايا", href: "/platform" },
    },

    aiAlongside: {
      eyebrow: "الذكاء خلف كل ميزة",
      headline: "نبيه يلاحظ",
      headlineAccent: "ما يفوتك.",
      body: [
        "مرشد ذكي يقرأ براندك أنت، لا الإنترنت.",
        "يسأل قبل أن يقول، ويُريك قبل أن يحكم. والقرار لك.",
      ],
      dialogue: {
        speaker: "نبيه",
        badge: "مثال توضيحي",
        steps: [
          {
            label: "يسأل",
            text: "سارة، قبل ما نكمّل عندي سؤال واحد. كتبتِ إن براندك فاخر، وإن جمهورك طلاب الجامعة. الطالب اللي في بالك، كم يصرف على كوب القهوة؟",
          },
          {
            label: "يُريك",
            text: "مقاهي كثيرة وقفت عند نفس النقطة. بعضها اختار فخامة قريبة: تجربة راقية بسعر يقدر عليه الطالب. تبين أوريك كيف تنكتب جملة التموضع بهالطريقة؟",
          },
          {
            label: "يحترم قرارك",
            text: "تمام، القرار قرارك يا سارة. سجّلته كسؤال مفتوح في الاستراتيجية، ونرجع له متى ما حبيتي.",
          },
        ],
      },
      places: {
        headline: "نبيه واحد، في كل خطوة",
        rows: [
          { where: "استبيان الاكتشاف", what: "يكشف التناقضات والأسئلة الناقصة قبل التصميم." },
          { where: "استبيان القيادة", what: "يُظهر أين تتفق القيادة وأين تختلف." },
          { where: "مركز الاستراتيجية", what: "يحوّل التحليل لمسودات ويفكّر معك." },
          { where: "موقع الدليل", what: "يكتب نصوص الأقسام باللغتين من استراتيجيتك." },
          { where: "صانع الموك اب", what: "يصنع المشهد بهويتك المعتمدة." },
          { where: "فحص النبرة", what: "يفحص النصوص ويعيد صياغتها أو يترجمها بصوتك." },
          { where: "«اسأل براندك»", what: "يجيب فريقك من المركز مع ذكر المصدر." },
        ],
        closing: "ما يكتشفه في خطوة يقرؤه في التي تليها، ويبقى محدّثاً مع كل تعديل.",
      },
      threePeople: {
        headline: "ثلاثة أشخاص، ونبيه واحد",
        cards: [
          {
            who: "للمستقل",
            lead: "مدرّبك الخاص.",
            text: "يقرأ إجابات العميل معك، ويبقى مخفياً تماماً خلف اسمك.",
          },
          {
            who: "لمن يبني برانده",
            lead: "مرشد من الصفر.",
            text: "يسألك عن الناقص فقط حتى تكتمل استراتيجيتك.",
          },
          {
            who: "لفريق الشركة",
            lead: "زميل يعرف البراند.",
            text: "يجيب عن السؤال السريع فوراً، ويشرح عند الحاجة.",
          },
        ],
      },
      whyNot: {
        headline: "لماذا لا يكفي ChatGPT؟",
        points: [
          "تشرح براندك في كل محادثة. نبيه قرأه مسبقاً.",
          "يكتب بصوت عام. نبيه يكتب بصوتك وباللغتين.",
          "يرى نصاً واحداً. نبيه يرى البراند كله.",
        ],
        closing: "ChatGPT يعرف العالم. نبيه يعرف براندك.",
      },
      limitsHeadline: "حدود واضحة",
      limits: [
        "نبيه يقترح مسودات بمصادرها، لا يغيّر شيئاً دون موافقتك، ولا يرسم شعاراً أبداً.",
      ],
      connector: {
        line: "وفي الخطط المدفوعة، يقرأ ChatGPT وClaude براندك عبر موصّل الذكاء الاصطناعي، ويقترحان تعديلات على الاستراتيجية تنتظر موافقتك.",
      },
      cta: {
        label: "تعرّف على نبيه",
        href: "/platform/nabeeh",
      },
    },

    /*
     * v2 §04.
     *
     * `headline` is `pillars.headline` word for word — the same approved
     * line, already transcreated, and this section is what it was always
     * claiming. The seven cell names follow the platform app's own Arabic
     * where it has one, so the marketing page and the product call the same
     * thing by the same name.
     */
    platformGrid: {
      headline: "كل ما يحتاجه البراند. وما يحتويه كل جزء.",
      cta: { label: "تعرّف على المنصة", href: "/platform" },
      subheadline: "كل وحدة تعمل وحدها، وتعمل أفضل مع البقية. ابدأ من أي واحدة.",
      stageLabels: {
        create: "المرحلة الأولى · اصنع",
        handOver: "المرحلة الثانية · سلّم",
        manage: "المرحلة الثالثة · أدِر",
      },
      replacesLabel: "بديل عن:",
      moduleLabel: "الوحدة",
      modules: [
        {
          n: 1,
          stage: "create",
          name: "استبيان الاكتشاف",
          replaces: "Google Forms وTypeform",
          promise: "أسئلة أفضل، وإجابات تتحول إلى عمل.",
          icon: "form",
          feats: [
            {
              name: "قوالب جاهزة",
              line: "براند جديد، وإعادة تصميم، وبراند فرعي، ومشروع تسمية، وإطلاق منتج.",
            },
            {
              name: "مكتبة أسئلة باللغتين",
              line: "كل سؤال كتبه استراتيجي براندات بالعربية والإنجليزية. أضف، واحذف، وأعد الترتيب.",
            },
            {
              name: "أسئلة مبنية للبراندات",
              line: "مقياس لسمات الشخصية، وترتيب حسب الأولوية، واختيار من صور مرجعية، ورفع الشعار الحالي.",
            },
            {
              name: "رابط للعميل دون حساب",
              line: "يجيب بالعربية أو الإنجليزية، والاستبيان يظهر بشعار استوديوك وألوانه.",
            },
            { name: "منطق بسيط", line: "أظهر سؤالاً أو أخفِه حسب إجابة سابقة." },
            {
              name: "ملاحظات المكالمة",
              line: "الصق ملاحظاتك أو نص المحضر من Zoom، لتدخل في التحليل مع الإجابات.",
            },
            { name: "مجاني وبلا حدود", line: "في كل الخطط." },
          ],
          link: { label: "استبيان الاكتشاف والتحليل الذكي", href: "/platform/discovery-forms" },
        },
        {
          n: 2,
          stage: "create",
          name: "مركز الاستراتيجية",
          replaces: "ملفات Word والعروض التقديمية",
          promise: "معظم الاستراتيجيات تعيش في ملف لا يُفتح بعد الاجتماع. هنا تعيش حيث تُستخدم.",
          icon: "layers",
          feats: [
            { name: "أسس البراند", line: "الرؤية، والرسالة، والغاية، والقيم." },
            { name: "التموضع والمنافسون", line: "أين يقف براندك، ومن حوله." },
            { name: "الشخصيات المستهدفة", line: "من تخاطب، وماذا يحتاج أن يسمع." },
            {
              name: "سمات الصوت",
              line: "«نحن كذا، لسنا كذا»، وهي أساس فحص النبرة لاحقاً.",
            },
            { name: "باللغتين", line: "كل حقل بالعربية والإنجليزية، جنباً إلى جنب." },
            {
              name: "من التحليل بنقرة",
              line: "نتائج التحليل الذكي تصل مسودات، تقبل منها ما يناسبك.",
            },
            {
              name: "تنتقل وحدها",
              line: "الاستراتيجية المعتمدة تظهر في موقع الدليل وفي صوت البراند دون نسخ.",
            },
            {
              name: "المساعد الاستراتيجي والعصف الذهني",
              line: "يفكّر معك في التموضع والتسمية والعبارات.",
              chip: "strategy-ai",
            },
          ],
          link: { label: "مركز الاستراتيجية", href: "/platform" },
        },
        {
          n: 3,
          stage: "create",
          name: "لوحات الإلهام",
          replaces: "Milanote وPinterest",
          promise: "مراجعك لا تبقى صوراً. تصبح قرارات.",
          icon: "grid",
          feats: [
            { name: "لوحة مرتّبة", line: "مناطق جاهزة تجمع فيها المراجع حسب نوعها." },
            {
              name: "الألوان من صورك",
              line: "يستخرج ماركيوس لوحة الألوان من البكسلات الحقيقية في صورك، ويقترحها مسودة لهويتك.",
            },
            {
              name: "خاصة حتى تعتمدها",
              line: "مراجع الإلهام لا تظهر في أي صفحة عامة.",
            },
            {
              name: "التوجيه الفني الذكي",
              line: "يقرأ نبيه اللوحة، ويقترح كلمات للمزاج، وألواناً، وثنائيات خطوط عربية ولاتينية.",
              chip: "art-direction",
            },
          ],
          link: { label: "لوحات الإلهام", href: "/platform" },
        },
        {
          n: 4,
          stage: "create",
          name: "مركز الأصول",
          replaces: "Google Drive وDropbox",
          promise: "أفلِت المجلد. والترتيب علينا.",
          icon: "folderOpen",
          feats: [
            {
              name: "استلام الملفات",
              line: "أفلِت مجلداً أو ملفاً مضغوطاً، ويفتحه ماركيوس في متصفحك.",
            },
            {
              name: "تصنيف تلقائي",
              line: "يتعرّف على الشعارات ونوع كل منها، ويجمع الخطوط في عائلات، ويستخرج الألوان.",
            },
            { name: "الخطوط العربية", line: "يتحقق أي الخطوط يدعم العربية فعلاً." },
            {
              name: "تأكيد واحد",
              line: "«وجدنا 6 ملفات شعار، وعائلتَي خطوط، و9 ألوان». تؤكد وتنتقل.",
            },
            {
              name: "نسخة واحدة صحيحة",
              line: "كل ملف في مكانه، والنسخة المعتمدة دائماً في المقدمة.",
            },
            {
              name: "تراخيص الخطوط",
              line: "الخطوط غير المرخّصة للتوزيع تُعرض ولا تُنزَّل.",
            },
          ],
          link: { label: "مركز الأصول", href: "/platform" },
        },
        {
          n: 5,
          stage: "create",
          name: "موقع دليل الهوية",
          replaces: "دليل PDF وGuidelines.site",
          promise: "من الملفات النهائية إلى موقع دليل كامل. ببضع نقرات.",
          icon: "book",
          feats: [
            { name: "8 تصاميم جاهزة", line: "اختر واحداً، ويُبنى الموقع مما يحتويه المشروع." },
            {
              name: "16 قسماً تبني نفسها",
              line: "نظام الشعار مع المساحة الآمنة وأمثلة الخطأ، والألوان مع فحص التباين، والخطوط، والصور، والاستراتيجية.",
            },
            {
              name: "محرّر كامل",
              line: "19 تخطيطاً للأقسام، وكتل تضيفها كما تشاء، وتراجع وإعادة.",
            },
            { name: "باللغتين", line: "دليل واحد يقرؤه كل زائر بلغته، لا دليلان." },
            { name: "على كل شاشة", line: "مراجعة على الحاسوب والجهاز اللوحي والجوال." },
            {
              name: "يتحدّث وحده",
              line: "غيّر لوناً في الأصول، فيتغيّر في كل صفحة من الدليل.",
            },
            { name: "نشر آمن", line: "رابط ماركيوس، أو حماية بكلمة مرور. ونطاقك الخاص قريباً." },
          ],
          link: { label: "موقع دليل الهوية", href: "/platform/guideline-site" },
        },
        {
          n: 6,
          stage: "create",
          name: "لوحة الاستوديو",
          replaces: "جداول المتابعة وTrello",
          promise: "كل عملائك، وكل مراحلهم، في نظرة واحدة.",
          icon: "scan",
          feats: [
            {
              name: "مسار لكل مشروع",
              line: "اكتشاف، وتحليل، واستراتيجية، واستكشاف، وتصميم، واستلام، وبناء، وتسليم. تجاوز ما لا تحتاجه.",
            },
            {
              name: "لوحة حسب المرحلة",
              line: "كل مشاريعك في أعمدة، فتعرف ما يحتاج انتباهك اليوم.",
            },
            { name: "الفريق والأدوار", line: "مالك، ومحرّر، ومشاهد." },
            { name: "العملاء ضيوف", line: "على الاستبيان والمراجعة، دون حساب ودون حدود." },
            {
              name: "أختام الموافقة",
              line: "يعتمد العميل الأقسام الأساسية من الدليل، ويُحفظ كل اعتماد بتاريخه.",
            },
          ],
          link: { label: "لوحة الاستوديو", href: "/platform/studio-board" },
        },
        {
          n: 7,
          stage: "handOver",
          name: "التسليم",
          replaces: "الملف المضغوط ورسالة الوداع",
          promise: "لا ملف مضغوط. ولا «final_FINAL_v3.pdf». براند يملكه عميلك فعلاً.",
          icon: "key",
          feats: [
            { name: "نقل الملكية", line: "ادعُ عميلك، ويصبح المركز ملكه بحسابه هو." },
            { name: "تبقى بدورك", line: "محرّراً أو مشاهداً، حسب ما اتفقتما." },
            {
              name: "حسابه واشتراكه",
              line: "ينتقل البراند إلى حساب عميلك، ويصبح اشتراكه له.",
            },
            {
              name: "التسليم مجاني",
              line: "نقل البراند إلى عميلك لا يكلّف شيئاً، في كل أنواع الحسابات.",
            },
          ],
          link: { label: "كيف يعمل التسليم", href: "/platform/handoff" },
        },
        {
          n: 8,
          stage: "manage",
          name: "صوت البراند وفحص النبرة",
          replaces: "Grammarly وWriter، لكل ما يخص صوت براندك",
          promise: "هل يتحدث هذا النص بصوت براندك؟ اعرف خلال ثوانٍ.",
          icon: "penSquare",
          feats: [
            {
              name: "سمات الصوت والأمثلة",
              line: "اكتب كيف يتحدث براندك مرة واحدة، مع نصوص تمثّله.",
            },
            {
              name: "مستوى العربية لكل قناة",
              line: "الفصحى أو الخليجية أو المصرية أو الشامية، والإنجليزية البريطانية أو الأمريكية.",
            },
            {
              name: "قاموس المصطلحات",
              line: "المفضّل، والممنوع، وما لا يُترجم، والترجمة المعتمدة لكل كلمة.",
            },
            {
              name: "المراجعة السريعة",
              line: "درجة من 100، وسبب كل ملاحظة، والكلمات الممنوعة، واختلاف مستوى اللغة.",
            },
            {
              name: "المراجعة المعمّقة",
              line: "شرح لكل ملاحظة، واقتراح صياغة لكل جملة.",
            },
            {
              name: "أعِد الصياغة، أو ترجِم، بصوت البراند",
              line: "من العربية إلى الإنجليزية وبالعكس، وفق قاموسك.",
            },
            { name: "نصّك لا يُحفظ", line: "نحفظ الدرجة، لا الكلمات." },
          ],
          link: { label: "صوت البراند", href: "/solutions/brand-voice" },
          link2: { label: "فحص النبرة", href: "/solutions/tone-checker" },
        },
        {
          n: 9,
          stage: "manage",
          name: "الشركة كلها",
          replaces: "المجلدات المشتركة، ورسائل «أين الشعار؟»",
          promise: "المحرّرون يغيّرون البراند. والبقية يستخدمونه مجاناً.",
          icon: "building",
          feats: [
            {
              name: "مشاهدون بلا حدود",
              line: "في الخطط المدفوعة، يدخل كل موظف المركز مجاناً، وينزّل الملف الصحيح، ويراجع كتاباته.",
            },
            {
              name: "وحّد رؤية القيادة",
              line: "استبيان واحد لقياداتك، وتقرير يُريك أين يتفقون وأين يختلفون. التقرير الأول مجاني.",
            },
            {
              name: "روابط الشركاء",
              line: "شارك الملفات المعتمدة مع وكالتك أو مطبعتك عبر رابط ينتهي في موعد تحدده.",
            },
            {
              name: "ادعُ الاستوديو",
              line: "يعمل الاستوديو داخل براندك، بمزايا اشتراكك.",
            },
            {
              name: "أدلّة الأقسام",
              line: "صوت ورسائل لكل قسم، وتوقيع باللغتين لكل موظف.",
              chip: "department-playbooks",
            },
            {
              name: "القوالب، والمراجعات، وصحة البراند",
              line: "منشورات وعروض بأصولك الحقيقية، وموافقات قبل النشر، ولوحة تعرضها على الإدارة.",
              chip: "brand-health",
            },
          ],
          link: { label: "المشاهدون والمشاركة", href: "/platform/viewers-sharing" },
        },
      ],
      cells: [
        { name: "الاستكشاف", href: "/platform#discovery" },
        {
          name: "مكتبة الأصول",

          href: "/platform#assets",
          line: "أفلِت الملف المضغوط النهائي. يرتّب ماركيوس الأساسي والأيقونة والأحادي والمعكوس.",
        },
        {
          name: "موقع الدليل",

          href: "/platform#guidelines",
          line: "الشعار، والألوان مع فحص التباين، والخطوط بالكتابتين. يُبنى في نقرات.",
        },
        {
          name: "التسليم",

          href: "/platform#handoff",
          line: "لا ملف مضغوط، ولا final_FINAL_v3.pdf. العميل يملك مركزاً حيّاً.",
        },
        {
          name: "مشاهدون بلا حدّ",

          href: "/pricing",
          line: "ادفع عن من يغيّرون البراند، لا عن من يستخدمونه.",
        },
        {
          name: "الحقوق والانتهاء",

          href: "/platform#rights",
          line: "نوافذ الاستخدام لكل منطقة، تُسحب قبل أن تنتهي.",
        },
        {
          name: "صحة البراند",

          href: "/platform#health",
          line: "اعرف ما فُحص، وما صُحّح، وأين تنقص العربية.",
        },
      ],
    },

    replaceStack: {
      headline: "ملفاتٌ أقل، وبراندٌ أوضح.",
      subheadline: "الأهم ليس عدد الأدوات التي تختصرها. الأهم أن كل ما يخص براندك أصبح متصلاً.",
      columns: {
        job: "المهمة",
        usually: "اليوم",
        markyos: "في ماركيوس",
        change: "الفرق الفعلي",
      },
      rows: [
        {
          job: "الاكتشاف والتحليل",
          usually: "Google Forms · ChatGPT",
          markyos: "استبيان باللغتين وتحليل ذكي",
          change: "يكشف التناقضات والأسئلة الناقصة. الأول مجاني",
        },
        {
          job: "الاستراتيجية",
          usually: "Word · Notion · عروض",
          markyos: "مركز استراتيجية باللغتين",
          change: "تنتقل تلقائياً إلى الدليل والصوت",
        },
        {
          job: "الأصول والملفات",
          usually: "Google Drive · Dropbox",
          markyos: "مكتبة تصنّف ملفاتك وحدها",
          change: "نسخة واحدة صحيحة لكل شعار وخط ولون",
        },
        {
          job: "دليل الهوية",
          usually: "PDF · Guidelines.site",
          markyos: "موقع دليل يُبنى من ملفاتك",
          change: "دقائق بدل أيام، وباللغتين معاً",
        },
        {
          job: "التسليم",
          usually: "WeTransfer · بريد",
          markyos: "نقل ملكية مركز حيّ للعميل",
          change: "يملكه العميل، باسمه",
        },
        {
          job: "صوت البراند",
          usually: "Grammarly · ChatGPT",
          markyos: "مدقّق نبرة يفهم العربية",
          change: "يفحص بصوتك ومصطلحاتك، بسعر البراند",
        },
        {
          job: "أسئلة الفريق والذكاء الاصطناعي",
          usually: "رسائل متكررة · ChatGPT",
          markyos: "«اسأل براندك» وموصّل الذكاء الاصطناعي",
          change: "فريقك وأدواتك يقرؤون براندك الحقيقي",
        },
      ],
      line: "أدوات أقل. براند واحد. ولغتان.",
      trademarkNote: "الأسماء المذكورة علامات تجارية لأصحابها، وتُذكر للوصف فقط.",
      link: { label: "كل المقارنات", href: "/compare" },
      notReplacedHeadline: "ما لا يحلّ ماركيوس محله",
      notReplaced: [
        {
          title: "أداة التصميم",
          line: "صمّم في Figma أو Illustrator. ماركيوس يستلم الملفات النهائية.",
          icon: "bezier",
        },
        {
          title: "المبيعات والفواتير",
          line: "العروض والفواتير تبقى في أدواتك الحالية.",
          icon: "invoice",
        },
        {
          title: "اللوح العام",
          line: "اجتماعاتك العامة في Miro تبقى كما هي.",
          icon: "chalkboard",
        },
      ],
    },
    /*
     * قائمة واحدة بلا تواريخ، لا ثلاثة مواسم.
     *
     * One undated list, not three dated seasons. Copy deck v4.1 collapsed
     * the roadmap, here and on /roadmap, for the two reasons written at the
     * roadmap block in content/pages/ar/pricing.ts: a dated promise is the
     * one thing src/lib/status.ts exists to keep off this site, and nine of
     * the entries that were here named features v4.1 removed.
     *
     * This section is not rendered -- it was cut from the homepage on
     * 5 Nov 2026 with four others, and its copy stayed. That is exactly why
     * it was worth correcting: unrendered copy is where a promise survives
     * longest after it stops being true.
     */
    comingNext: {
      headline: "المنظومة تكبر. وهذا ما يأتي بعد ذلك.",
      subheadline: "نبني بشفافية، ودون مواعيد: كل ميزة تصل حين تصبح حقيقية.",
      phases: [
        {
          season: "قريباً",
          theme: "قيد البناء الآن",
          items: [
            "لوحات الإلهام، والألوان مستخرجة من صورك الحقيقية",
            "التوجيه الفني من نبيه",
            "أدلّة الأقسام",
            "تحويل دليل PDF قديم إلى مركز حيّ",
            "مراجعة كتاباتك في أي مكان عبر إضافة Chrome",
            "طلبات المراجعة والموافقة، ولوحة لصحة البراند",
            "من نزّل ماذا من روابط الشركاء",
            "تسجيل دخول موحّد وسجلات تدقيق للفرق الأكبر",
          ],
        },
      ],
      link: { label: "اطّلع على خريطة الطريق كاملة", href: "/roadmap" },
    },

    pricingTeaser: currentPricingTeaser("ar"),

    founderNote: {
      headline: "لماذا بنيت ماركيوس",
      body: [
        "منذ 2019 وأنا أعمل مصمماً واستراتيجياً للبراندات. وفي كل مشروع كنت أفتح الأدوات نفسها: استبياناً في Google Forms، ولوحة في Milanote، واستراتيجية في ملف Word، ومجلداً في Drive، ودليلاً بصيغة PDF. وفي كل مرة، كان البراند يبهت بعد التسليم بأشهر، والعربية دائماً الجزء الأضعف، لأن كل أداة بُنيت للإنجليزية أولاً.",
        "ماركيوس هو المكان الذي تمنّيته في كل واحد من تلك المشاريع: منظومة واحدة يُصنع فيها البراند، ويُسلَّم، ويعيش، بالعربية والإنجليزية على قدم المساواة.",
      ],
      signature: "عبدالله سعيدان، المؤسس",
    },

    faq: {
      headline: "أسئلة، وأجوبة قصيرة.",
      items: [
        {
          question: "هل ماركيوس أداة تصميم؟",
          answer: "لا. صمّم في Figma أو Illustrator، وماركيوس يجمع كل ما حول الهوية.",
        },
        {
          question: "من نبيه؟ وهل يراه عميلي؟",
          answer:
            "نبيه هو الذكاء الاصطناعي داخل ماركيوس. يقرأ براندك ويكتب مسودات بمصادرها، ولا يظهر أبداً في أي شيء يراه عميلك.",
        },
        {
          question: "هل يصمّم نبيه الشعارات؟",
          answer: "أبداً. يقرأ ويكتب نصوصاً فقط؛ وفي الموك اب يضع ماركيوس هويتك أنت.",
        },
        {
          question: "هل أحتاج إلى استوديو لأستخدم ماركيوس؟",
          answer: "لا. تبدأ الشركة وحدها، ويمكنها دعوة الاستوديو لاحقاً مجاناً.",
        },
        {
          question: "ماذا يحدث لمركز عميلي بعد التسليم إن لم يدفع؟",
          answer:
            "يبقى حيّاً ومجانياً بشارة «صُنع بماركيوس». وحين يشترك، تختفي الشارة.",
        },
        {
          question: "هل أستطيع ربط ChatGPT أو Claude ببراندي؟",
          answer: "نعم، في كل الخطط المدفوعة. تقرأ الأداة براندك، وتقترح تعديلات على الاستراتيجية لا تُطبَّق إلا بموافقتك. يربط كل عضو في الفريق أداته، ويستطيع مالك البراند فصل أي أداة.",
        },
      ],
      link: { label: "كل الأسئلة", href: "/pricing#faq" },
    },

    finalCta: {
      eyebrow: "ابدأ اليوم",
      headline: "ابنِ الهوية. سلّمها. وأبقِها حيّة.",
      subheadline: "براندك كله في مكان واحد باللغتين. تفتحه بعد سنة فتجده كما تركته.",
      studioCta: { label: "أصمّم هويات لعملائي", href: "/start?type=studio" },
      companyCta: { label: "أدير براند شركتي", href: "/start?type=company" },
      microcopy: "جرّب 14 يوماً مجاناً، دون بطاقة دفع.",
      beta: {
        studioCta: { label: "احجز مكان استوديوك", href: "/start?type=studio" },
        companyCta: { label: "احجز مكان شركتك", href: "/start?type=company" },
        microcopy: "25 مكاناً للاستوديوهات و15 للشركات في البرنامج التجريبي.",
      },
    },
  },
};

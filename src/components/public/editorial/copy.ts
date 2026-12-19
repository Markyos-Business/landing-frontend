import type { Collection } from "@/lib/content";
import type { Locale } from "@/lib/i18n/locales";

/* ── plurals ──────────────────────────────────────────────────────────────
 *
 * Arabic does not have one plural, it has six categories, and a count of one
 * takes a different word from a count of three — "1 دقائق" is as wrong as
 * "1 minutes" and was on every card in the Help Center until a screenshot
 * caught it. `Intl.PluralRules` knows the categories; these map them to each
 * noun's four written forms. Written out rather than templated, because the
 * number itself disappears in the dual and the singular — which is exactly
 * the case a format string gets wrong.
 */
const AR_PLURAL = new Intl.PluralRules("ar");

export function arabicMinutes(count: number): string {
  switch (AR_PLURAL.select(count)) {
    case "one":
      return "دقيقة واحدة للقراءة";
    case "two":
      return "دقيقتان للقراءة";
    case "few":
      return `${count} دقائق للقراءة`;
    default:
      return `${count} دقيقة للقراءة`;
  }
}

export function arabicArticles(count: number): string {
  switch (AR_PLURAL.select(count)) {
    case "zero":
      return "لا مقالات";
    case "one":
      return "مقال واحد";
    case "two":
      return "مقالان";
    case "few":
      return `${count} مقالات`;
    default:
      return `${count} مقالاً`;
  }
}

/*
 * The URL segment for each collection.
 *
 * Four of the five are their own name. `whatsNew` is not: the route is
 * `/whats-new`, which cannot be a TypeScript key without quoting it
 * everywhere, and a hyphen in an identifier is the kind of thing that
 * silently becomes `/whatsNew` in one link out of twenty. One map, and every
 * link below reads it.
 */
export const PATH: Record<Collection, string> = {
  blog: "blog",
  guides: "guides",
  help: "help",
  compare: "compare",
  whatsNew: "whats-new",
};


export type CollectionCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  empty: string;
  back: string;
  readingTime: (minutes: number) => string;
  /** Said on every piece ticked "Placeholder content" in the panel. */
  provisional: string;
};

/*
 * The four hubs' search titles and descriptions (SEO-3/4, 5 Dec review).
 * Not the headline: a headline is 25 to 50 characters and a results page
 * shows about 155, so each hub had a description that said almost nothing.
 * Text from release/staging-v1 (content/<lang>/company.json); `check:meta`
 * holds descriptions to 70 to 160 characters.
 */
export const HUB_META: Record<"blog" | "guides" | "compare" | "whatsNew", Record<Locale, { title: string; description: string }>> = {
  blog: {
    ar: { title: "المدونة · ماركيوس", description: "ما تعلّمناه من بناء العلامات التجارية وتسليمها: مقالات عن الهوية، والاستراتيجية، والكتابة بالعربية والإنجليزية." },
    en: { title: "Blog · Markyos", description: "What building brands taught us: articles on identity, strategy, handoff and writing a brand in Arabic and English." },
  },
  guides: {
    ar: { title: "أدلة وقوالب مجانية للعلامات · ماركيوس", description: "أدلة وقوالب مجانية لمن يبني العلامات التجارية، بالعربية والإنجليزية. خذها مجاناً، واستخدمها في مشروعك غداً." },
    en: { title: "Free brand guides and templates · Markyos", description: "Free guides and templates for people who build brands, in Arabic and English. Take them free, and use them on your next project tomorrow." },
  },
  compare: {
    ar: { title: "مقارنات صريحة · ماركيوس", description: "مقارنات صريحة بين ماركيوس والأدوات التي تستخدمها: ما نفعله أفضل، وما تفعله أدواتك أفضل، ومتى لا تحتاجنا أصلاً." },
    en: { title: "Honest comparisons · Markyos", description: "What we do better, what your tools do better, and when you don't need us at all." },
  },
  whatsNew: {
    ar: { title: "الجديد · ماركيوس", description: "كل تحديث في ماركيوس بسطر واحد: ما تغيّر، ولماذا يهمّك. سجلّ لما نُطلقه، بالعربية والإنجليزية." },
    en: { title: "What's new · Markyos", description: "Every Markyos update in a line: what changed, and why it matters to you. A record of what we ship, in Arabic and English." },
  },
};

export const COLLECTIONS: Record<Collection, Record<Locale, CollectionCopy>> = {
  blog: {
    ar: {
      eyebrow: "الموارد",
      title: "من كواليس إدارة العلامات",
      lead: "كيف تتحول إجابة في اجتماع إلى قرار تصميمي؟ وكيف تحافظ الشركة على صوتها بعد التسليم؟ اقرأ عن الأسئلة التي تواجه المصممين والفرق أثناء العمل.",
      empty: "لا توجد مقالات بعد. الأولى قيد الكتابة.",
      back: "المدونة",
      readingTime: arabicMinutes,
      provisional:
        "هذه المقالة محتوى مبدئي، كُتبت لتجربة تصميم الصفحة قبل أن نكتب مقالاتنا الحقيقية. لا تعتمد على تفاصيلها، ولا تشاركها خارج الفريق.",
    },
    en: {
      eyebrow: "Resources",
      title: "Brand decisions in practice",
      lead: "Explore the choices behind a design brief, the work that follows handoff and the everyday details that keep a brand recognizable.",
      empty: "No posts yet. The first one is being written.",
      back: "Blog",
      readingTime: (m) => `${m} min read`,
      provisional:
        "This piece is placeholder content, written to try the page design before the real articles are written. Don't rely on it or share it outside the team.",
    },
  },
  guides: {
    ar: {
      eyebrow: "الموارد",
      title: "خطوات تقدر تطبّقها على مشروعك",
      lead: "اختر المرحلة التي تعمل عليها. ابدأ بأسئلة الاكتشاف، أو انتقل إلى تنظيم الملفات وكتابة قواعد الاستخدام ومراجعة الدليل.",
      empty: "الأدلة قيد الكتابة.",
      back: "الأدلة",
      readingTime: arabicMinutes,
      provisional:
        "هذا الدليل محتوى مبدئي، كُتب لتجربة تصميم الصفحة قبل أن نكتب أدلّتنا الحقيقية. لا تعتمد على تفاصيله، ولا تشاركه خارج الفريق.",
    },
    en: {
      eyebrow: "Resources",
      title: "Work through your next brand task",
      lead: "Start with client discovery or jump straight to organizing files, documenting usage and reviewing the guide.",
      empty: "The guides are being written.",
      back: "Guides",
      readingTime: (m) => `${m} min read`,
      provisional:
        "This guide is placeholder content, written to try the page design before the real guides are written.",
    },
  },
  compare: {
    ar: {
      eyebrow: "الموارد",
      title: "ما الذي تحتاجه بعد حفظ الملفات؟",
      lead: "المجلد المشترك يساعدك على الوصول إلى الشعار. الدليل يوضح طريقة استخدامه. في ماركيوس يرتبط الشعار بقاعدته وتبقى الاستراتيجية متاحة للفريق.",
      empty: "المقارنات قيد الكتابة.",
      back: "المقارنات",
      readingTime: arabicMinutes,
      provisional:
        "هذه المقارنة محتوى مبدئي. لا تعتمد على تفاصيلها، ولا تشاركها خارج الفريق.",
    },
    en: {
      eyebrow: "Resources",
      title: "What happens after you find the file?",
      lead: "A shared folder gets you to the logo. A guide explains how to use it. Markyos connects the two and keeps the strategy available for the next decision.",
      empty: "The comparisons are being written.",
      back: "Comparisons",
      readingTime: (m) => `${m} min read`,
      provisional:
        "This comparison is placeholder content. Don't rely on it or share it outside the team.",
    },
  },
  whatsNew: {
    ar: {
      eyebrow: "الموارد",
      title: "كل تحديث بسطر.",
      lead: "ما تغيّر، ولماذا يهمّك.",
      empty: "لا توجد تحديثات بعد.",
      back: "الجديد",
      readingTime: arabicMinutes,
      provisional:
        "هذا التحديث محتوى مبدئي. لا تعتمد على تفاصيله، ولا تشاركه خارج الفريق.",
    },
    en: {
      eyebrow: "Resources",
      title: "Every update in a line.",
      lead: "What changed, and why it matters.",
      empty: "No updates yet.",
      back: "What's new",
      readingTime: (m) => `${m} min read`,
      provisional:
        "This update is placeholder content. Don't rely on it or share it outside the team.",
    },
  },
  help: {
    ar: {
      eyebrow: "مركز المساعدة",
      title: "كيف نقدر نساعدك؟",
      lead: "ابحث باسم الخاصية أو اكتب ما تحاول إنجازه.",
      empty: "ما لقينا نتيجة مطابقة. جرّب كلمة أقصر، مثل «النبرة» أو «التسليم».",
      back: "مركز المساعدة",
      readingTime: arabicMinutes,
      provisional:
        "هذا المقال محتوى مبدئي، كُتب لتجربة تصميم الصفحة. قد تختلف الخطوات عن المنتج النهائي.",
    },
    en: {
      eyebrow: "Help center",
      title: "How can we help?",
      lead: "Search by feature or describe what you're trying to do.",
      empty: "No matching articles. Try a shorter search, such as \"voice\" or \"handoff\".",
      back: "Help center",
      readingTime: (m) => `${m} min read`,
      provisional:
        "This article is placeholder content, written to try the page design.",
    },
  },
};

/*
 * The structural words, shared by all three collections.
 *
 * Here and not in `COLLECTIONS` because they say the same thing on every one
 * of them — "latest", "all", "categories", "share". Three copies of each
 * would be three places for them to drift apart.
 */
export const UI: Record<
  Locale,
  {
    latest: string;
    all: string;
    categories: string;
    related: string;
    share: string;
    searchLabel: string;
    searchPlaceholder: string;
    clear: string;
    noMatch: string;
    /** Names the suggestion list under the search field. */
    suggestions: string;
    articles: (n: number) => string;
    date: string;
    category: string;
    reading: string;
    results: (n: number) => string;
  }
> = {
  ar: {
    latest: "أحدث المقالات",
    all: "كل المقالات",
    categories: "التصنيفات",
    related: "اقرأ أيضاً",
    share: "شارك",
    searchLabel: "ابحث في مركز المساعدة",
    searchPlaceholder: "ابحث في مقالات المساعدة…",
    clear: "امسح البحث",
    noMatch: "لا توجد مقالات تطابق بحثك.",
    suggestions: "نتائج مقترحة",
    articles: arabicArticles,
    date: "التاريخ",
    category: "التصنيف",
    reading: "وقت القراءة",
    results: arabicArticles,
  },
  en: {
    latest: "Latest posts",
    all: "All posts",
    categories: "Categories",
    related: "Read next",
    share: "Share",
    searchLabel: "Search the Help Center",
    searchPlaceholder: "Search help articles…",
    clear: "Clear search",
    noMatch: "No articles match your search.",
    suggestions: "Suggested results",
    articles: (n) => (n === 1 ? "1 article" : `${n} articles`),
    date: "Date",
    category: "Category",
    reading: "Reading time",
    results: (n) => (n === 1 ? "1 result" : `${n} results`),
  },
};

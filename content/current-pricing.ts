import type { PageBlock, PageDoc, PlanCard } from "./pages/types";
import type { OfferBarCopy, PlanCopy, PricingTeaserCopy, PricingTeaserPlans } from "./types";

/*
 * Pricing v5.2 copy, powered by the backend's `GET /billing/plans/`.
 *
 * Every plan price, yearly rate, launch discount, add-on price, brand/member
 * limit and Nabeeh monthly allowance comes from `BillingPlans` at render time
 * (read by `src/lib/billing/plans.ts`). When `plans` is `null` (offline build),
 * every section still renders cleanly with sign-up links and zero guessed figures.
 */

export type AccountType = "freelancer" | "studio" | "company";
export type PricingTab = "freelancers" | "studios" | "companies";
export type PricingAudience = "builders" | "companies";
type Locale = "en" | "ar";

/** What a brand/account may have. `null` is no limit. */
export type PlanLimits = { brands: number | null; editors: number | null };

export type AddonPlan = {
  monthly: number;
  limit: string;
  adds: number;
  maxUnits?: number;
  onSale?: boolean;
};

export type AccountPlanData = {
  scope?: "account" | "brand";
  monthly: number;
  yearly?: number;
  yearlyOnSale?: boolean;
  limits: PlanLimits;
  addons?: Record<string, AddonPlan>;
};

export type AiLimitMap = Record<string, number | null>;

/** `GET /billing/plans/`, as the backend sends it. Amounts are cents. */
export type BillingPlans = {
  currency: string;
  interval: "month";
  perBrand: boolean;
  trialDays?: number;
  launchOffer?: {
    percentOff: number;
    months: number;
    endsAt?: string | null;
    plans?: Record<string, number>;
  } | null;
  launchTerms?: {
    percentOff: number;
    months: number;
  };
  free: PlanLimits & {
    publishedSites?: number;
    editorsByType?: Record<string, number>;
  };
  ai?: {
    free?: AiLimitMap;
    freelancer?: AiLimitMap;
    studio?: AiLimitMap;
    company_free?: AiLimitMap;
    company?: AiLimitMap;
  };
  types: Record<AccountType, AccountPlanData>;
};

/** Card order in the account-type model: recommended in the middle. */
export const ACCOUNT_TYPES = ["freelancer", "studio", "company"] as const satisfies readonly AccountType[];

/** Format cents as currency in en-US tabular format ("$12", "$8.40"). */
export function formatMoney(cents: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

/** Format an integer with Western digits and thousands separator. */
function fmtNum(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

/** Discounted cents for a percentage off, rounded to nearest cent. */
function discountCents(cents: number, percentOff: number): number {
  return Math.round((cents * (100 - percentOff)) / 100);
}

/** Format money naturally inside Arabic or English prose. */
export function moneyInProse(cents: number, currency: string, locale: Locale): string {
  if (locale === "en") return formatMoney(cents, currency);
  const dollars = cents / 100;
  const formatted = cents % 100 === 0 ? fmtNum(dollars) : dollars.toFixed(2);
  if (currency.toUpperCase() !== "USD") return `${formatted} ${currency.toUpperCase()}`;
  return dollars <= 10 && Number.isInteger(dollars) ? `${formatted} دولارات` : `${formatted} دولاراً`;
}

const signup = (type: AccountType) => `/start?type=${type}`;

const teaserCopy = {
  en: {
    names: { freelancer: "Freelancer", studio: "Studio", company: "Company" },
    who: {
      freelancer: "For one person running a few client brands.",
      studio: "For studios running client brands with a team. Brands you hand off don't count.",
      company: "For a company running its own brand, with the tone check and Ask the Brand.",
    },
    period: {
      freelancer: "/ month",
      studio: "/ month",
      company: "/ month per brand",
    },
    yearlyPeriod: {
      freelancer: "/ year",
      studio: "/ year",
      company: "/ year per brand",
    },
    activeBrands: "Active brands",
    members: "Team",
    editors: "Editors",
    viewers: "Viewers",
    unlimited: "Unlimited",
    alone: "You work alone",
    cta: (days: number) => `Try free for ${days} days`,
    badge: "Recommended",
  },
  ar: {
    names: { freelancer: "مستقل", studio: "استوديو", company: "شركة" },
    who: {
      freelancer: "لمن يدير براندات عدد من العملاء وحده.",
      studio: "للاستوديوهات التي تدير براندات عملائها مع فريق. والبراند الذي تسلّمه لا يُحتسب.",
      company: "لشركة تدير براندها بنفسها، مع فحص النبرة و«اسأل براندك».",
    },
    period: {
      freelancer: "شهرياً",
      studio: "شهرياً",
      company: "شهرياً لكل براند",
    },
    yearlyPeriod: {
      freelancer: "سنوياً",
      studio: "سنوياً",
      company: "سنوياً لكل براند",
    },
    activeBrands: "البراندات النشطة",
    members: "الفريق",
    editors: "المحرّرون",
    viewers: "المشاهدون",
    unlimited: "بلا حدود",
    alone: "تعمل وحدك",
    cta: (days: number) => `جرّب ${days} يوماً مجاناً`,
    badge: "الأنسب",
  },
};

function membersCount(type: AccountType, editors: number | null, locale: Locale): string {
  const c = teaserCopy[locale];
  if (type === "freelancer" || editors === 0) return c.alone;
  if (editors === null) return c.unlimited;
  // Studio counts owner + editors (= 5 total when editors is 4).
  const total = type === "studio" ? editors + 1 : editors;
  return locale === "ar" ? `${total} أعضاء` : `${total} team members`;
}

function accountPlan(
  type: AccountType,
  locale: Locale,
  plans: BillingPlans | null,
): PlanCard & { cta: { label: string; href: string } } {
  const c = teaserCopy[locale];
  const figures = plans?.types[type];
  const trialDays = plans?.trialDays ?? 14;
  const rows: { label: string; value: string }[] = [];

  if (figures) {
    if (type === "company") {
      rows.push({
        label: c.editors,
        value: figures.limits.editors === null ? c.unlimited : String(figures.limits.editors),
      });
      rows.push({ label: c.viewers, value: c.unlimited });
    } else {
      rows.push({
        label: c.activeBrands,
        value:
          figures.limits.brands === null
            ? c.unlimited
            : locale === "ar"
              ? `حتى ${figures.limits.brands}`
              : `Up to ${figures.limits.brands}`,
      });
      rows.push({
        label: c.members,
        value: membersCount(type, figures.limits.editors, locale),
      });
    }
  }

  return {
    name: c.names[type],
    price: figures && plans ? formatMoney(figures.monthly, plans.currency) : undefined,
    period: figures ? c.period[type] : undefined,
    who: c.who[type],
    rows,
    recommended: type === "studio",
    cta: { label: c.cta(trialDays), href: signup(type) },
  };
}

/** The homepage teaser's words, unified with /pricing. */
export function currentPricingTeaser(locale: Locale): PricingTeaserCopy {
  const ar = locale === "ar";
  return {
    headline: ar ? "ابدأ مجاناً. ادفع حين يبدأ العمل." : "Start free. Pay when it's working.",
    body: ar
      ? "جرّب أي باقة مدفوعة 14 يوماً دون بطاقة دفع. بعدها اشترك أو ابقَ على المجانية، ولا يُحذف شيء."
      : "Try any paid plan for 14 days, no card needed. Then subscribe, or stay on Free. Nothing is deleted.",
    studioToggle: ar ? "للاستوديوهات والمستقلين" : "For studios and freelancers",
    companyToggle: ar ? "للشركات" : "For companies",
    billingLabel: ar ? "دورة الفوترة" : "Billing cycle",
    monthlyLabel: ar ? "شهرياً" : "Monthly",
    yearlyLabel: ar ? "سنوياً" : "Yearly",
    yearlyBadge: ar ? "شهران مجاناً" : "2 months free",
    recommendedLabel: teaserCopy[locale].badge,
    studioNote: ar
      ? "تبدأ مجاناً دائماً ببراند واحد ومشروع جديد كل 30 يوماً، مع شارة «صُنع بماركيوس»."
      : "Start free anytime with 1 brand and 1 new project every 30 days, with the \"Made with Markyos\" badge.",
    companyNote: ar
      ? "وباقة مجانية للشركات: براند واحد، ومحرّر واحد و25 مشاهداً، مع فحص النبرة و«اسأل براندك»."
      : "Plus Company Free: 1 brand, 1 editor and 25 viewers, with the tone check and Ask the Brand.",
    underBoth: ar
      ? "الأسعار بالدولار الأمريكي عبر PayPal، وسنوياً تحصل على شهرين مجاناً."
      : "Prices in US dollars through PayPal. Yearly gives you two months free.",
    link: { label: ar ? "كل التفاصيل والحدود" : "Every detail and limit", href: "/pricing" },
  };
}

/**
 * A plan's yearly price only while checkout sells yearly billing for it
 * (`yearlyOnSale` from /billing/plans/), so the site never offers a yearly
 * price the buyer can't pay.
 */
const yearlyOnSale = (plan: { yearly?: number; yearlyOnSale?: boolean } | undefined) => (plan?.yearlyOnSale ? plan.yearly : undefined);

/** The homepage teaser's cards, read live from `/billing/plans/` with the exact same figures as `/pricing`. */
export function teaserPlans(locale: Locale, plans: BillingPlans | null): PricingTeaserPlans {
  const pct = plans?.launchOffer?.percentOff ?? plans?.launchTerms?.percentOff ?? 30;
  const offerMonths = plans?.launchOffer?.months ?? plans?.launchTerms?.months ?? 3;
  const hasLaunchOffer = Boolean(plans?.launchOffer);
  const card = (type: AccountType): PlanCopy => {
    const plan = accountPlan(type, locale, plans);
    const figures = plans?.types[type];
    const yearly = yearlyOnSale(figures);
    const yearlyPrice = yearly && plans ? formatMoney(yearly, plans.currency) : undefined;
    const launchNote =
      hasLaunchOffer && figures && plans
        ? launchPriceLine(locale, formatMoney(discountCents(figures.monthly, pct), plans.currency), offerMonths)
        : undefined;
    return {
      name: plan.name,
      price: plan.price,
      period: plan.price ? plan.period : undefined,
      yearlyPrice,
      yearlyPeriod: yearlyPrice ? teaserCopy[locale].yearlyPeriod[type] : undefined,
      launchNote,
      rows: plan.rows,
      line: plan.who ?? "",
      recommended: plan.recommended,
      cta: plan.cta,
    };
  };
  return {
    studioPlans: [card("freelancer"), card("studio")],
    companyPlans: [card("company")],
  };
}

/** Compat wrapper for `resolvePriced` used on solution/audience detail pages. */
export function resolvePriced(
  block: Extract<PageBlock, { kind: "priced" }>,
  locale: Locale,
  plans: BillingPlans | null,
): Extract<PageBlock, { kind: "plans" | "table" }> {
  const ar = locale === "ar";
  if (block.part === "plans") {
    return {
      kind: "plans",
      id: block.id,
      title: ar ? "اختر الخطة المناسبة." : "Choose your plan.",
      lead: ar ? "باقة واحدة لكل طريقة عمل، وكل حدودها أمامك." : "One plan for each way of working, every limit in plain sight.",
      recommendedLabel: teaserCopy[locale].badge,
      plans: ACCOUNT_TYPES.map((t) => accountPlan(t, locale, plans)),
      note: ar
        ? "الأسعار بالدولار الأمريكي عبر PayPal. جرّب أي باقة مدفوعة 14 يوماً دون بطاقة."
        : "Prices in US dollars through PayPal. Try any paid plan free for 14 days with no card.",
    };
  }
  const type = block.type ?? "studio";
  const figures = plans?.types[type];
  const freeLabel = ar ? "المجانية" : "Free";
  const paidName = teaserCopy[locale].names[type];
  const rows: (string | { text: string; strong?: boolean })[][] = [];
  if (plans && figures) {
    rows.push([
      ar ? "السعر الشهري" : "Monthly price",
      ar ? "مجاناً" : "Free",
      { text: `${formatMoney(figures.monthly, plans.currency)} ${teaserCopy[locale].period[type]}`, strong: true },
    ]);
    const yearly = yearlyOnSale(figures);
    if (yearly) {
      rows.push([
        ar ? "السنوي (شهران مجاناً)" : "Yearly (two months free)",
        ar ? "مجاناً" : "Free",
        { text: `${formatMoney(yearly, plans.currency)} ${ar ? "سنوياً" : "/ year"}`, strong: true },
      ]);
    }
    rows.push([
      ar ? "البراندات النشطة" : "Active brands",
      String(plans.free.brands ?? 1),
      { text: figures.limits.brands === null ? teaserCopy[locale].unlimited : String(figures.limits.brands), strong: true },
    ]);
  }
  rows.push([
    ar ? "التجربة المجانية" : "Free trial",
    ar ? "مجاناً دائماً" : "Free always",
    { text: ar ? `${plans?.trialDays ?? 14} يوماً دون بطاقة` : `${plans?.trialDays ?? 14} days, no card`, strong: true },
  ]);
  rows.push([
    ar ? "شارة «صُنع بماركيوس»" : "\"Made with Markyos\" badge",
    ar ? "ظاهرة" : "Shown",
    { text: ar ? "مُزالة" : "Removed", strong: true },
  ]);

  return {
    kind: "table",
    id: block.id,
    title: block.title ?? (ar ? "المجانية مقابل المدفوعة." : "Free next to paid."),
    numeric: true,
    head: ["", freeLabel, { text: paidName, strong: true }],
    rows,
    note: ar ? "البراند الذي تسلّمه لعميلك لا يُحتسب من حدّ البراندات النشطة." : "Brands you hand off to clients do not count against your active brand limit.",
  };
}

/** Audience page shortcut (used in solutions-audience.ts). */
export function audiencePlanTable(type: AccountType, _locale: Locale, title: string): PageBlock {
  return { kind: "priced", part: "audience", type, title };
}

/** Sitemap / registry entry for /pricing (rendered by dedicated src/app/[lang]/pricing/page.tsx). */
export function currentPricingPage(locale: Locale): PageDoc {
  const ar = locale === "ar";
  return {
    path: "/pricing",
    shortTitle: ar ? "الأسعار" : "Pricing",
    title: ar ? "الأسعار والباقات · ماركيوس" : "Pricing and Plans · Markyos",
    description: ar
      ? "ابدأ مجاناً، وجرّب أي باقة مدفوعة 14 يوماً دون بطاقة. باقة واحدة لكل طريقة عمل، وكل حدودها أمامك."
      : "Start free, and try any paid plan for 14 days with no card. One plan for each way of working, every limit in plain sight.",
    breadcrumbs: [{ label: ar ? "الرئيسية" : "Home", href: "/" }],
    priority: 0.9,
    blocks: [
      {
        kind: "hero",
        title: ar ? "ابدأ مجاناً. ادفع حين يبدأ العمل." : "Start free. Pay when it's working.",
        lead: ar
          ? "باقة واحدة لكل طريقة عمل، وكل حدودها أمامك."
          : "One plan for each way of working, every limit in plain sight.",
      },
      { kind: "priced", part: "plans", id: "plans" },
      { kind: "priced", part: "compare", id: "compare" },
    ],
  };
}

/*
 * The launch offer in words, one wording everywhere it appears (announcement
 * bar, pricing hero, cards, launch table, FAQ, homepage). Pre-launch pass,
 * 19 Dec 2026: the bar, the pricing strip and the homepage each phrased it
 * differently, and only some of them said it is for monthly billing. The
 * figures still come from /billing/plans/; this only words them.
 */
function offerMonthsWords(locale: Locale, months: number): string {
  if (locale === "ar") {
    if (months === 1) return "شهر";
    if (months === 2) return "شهرين";
    if (months === 3) return "ثلاثة أشهر";
    return months <= 10 ? `${months} أشهر` : `${months} شهراً`;
  }
  const spelled: Record<number, string> = { 2: "two", 3: "three", 6: "six" };
  return months === 1 ? "month" : `${spelled[months] ?? months} months`;
}

/** "Get 30% off your first three months on a monthly plan." */
export function launchOfferLine(locale: Locale, pct: number, months: number): string {
  const m = offerMonthsWords(locale, months);
  return locale === "ar"
    ? `خصم الإطلاق ${pct}% على الاشتراك الشهري لأول ${m}.`
    : `Get ${pct}% off your first ${m} on a monthly plan.`;
}

/** A card's discounted figure: "Launch price: $8.40 a month for your first three months". */
function launchPriceLine(locale: Locale, price: string, months: number): string {
  const m = offerMonthsWords(locale, months);
  return locale === "ar"
    ? `سعر الإطلاق: ${price} شهرياً لأول ${m}`
    : `Launch price: ${price} a month for your first ${m}`;
}

/**
 * The announcement bar stays hidden until checkout activates a live dated launch offer.
 */
export function currentLaunchOffer(locale: Locale, plans: BillingPlans | null): OfferBarCopy | null {
  /*
   * Copy v6: the launch offer is on every page, above the nav, with no clock,
   * but only while checkout sells it. The backend's /billing/plans/ says so
   * (`launchOffer`, set by an admin in /admin/billing); no offer there, no
   * bar here, so the site never advertises a discount checkout won't give.
   */
  const offer = plans?.launchOffer;
  if (!offer) return null;
  const ar = locale === "ar";
  const p = offer.percentOff;
  const months = offerMonthsWords(locale, offer.months);
  return {
    // The full line, without its full stop: the bar is a link, not a sentence.
    label: launchOfferLine(locale, p, offer.months).replace(/\.$/, ""),
    // Below 810px: still says monthly, so the short line is not a different offer.
    short: ar ? `خصم ${p}% على الشهري لأول ${months}` : `${p}% off ${months} on monthly plans`,
    link: { label: "", href: "/pricing" },
    close: ar ? "إغلاق" : "Close",
  };
}

/* ── Full Pricing v5.2 View Model (used by src/app/[lang]/pricing/page.tsx) ─ */

export type PricingV52Card = {
  id: string;
  name: string;
  line: string;
  highlighted?: boolean;
  comingSoon?: boolean;
  free?: boolean;
  monthlyPrice: string | null;
  monthlyUnit: string;
  yearlyPrice: string | null;
  yearlyUnit: string;
  yearlySubline: string | null;
  launchMonthlyNote: string | null;
  pickIf?: string;
  bullets: string[];
  cta: { label: string; href: string };
};

export type CompareCell =
  | { kind: "check" }
  | { kind: "blank" }
  | { kind: "soon" }
  | { kind: "infinity" }
  | { kind: "text"; value: string; strong?: boolean };

export type CompareGroup = {
  title: string;
  rows: { label: string; soon?: boolean; cells: CompareCell[] }[];
};

export type CompareTableData = {
  id: "builders" | "companies";
  title: string;
  columns: { id: string; name: string; monthly: string | null; yearly: string | null; unit: string; highlighted?: boolean; cta: { label: string; href: string } }[];
  groups: CompareGroup[];
};

export type AddonCard = {
  id: string;
  name: string;
  detail: string;
  price: string | null;
  cadence: string;
  tabs: PricingTab[];
  isPack?: boolean;
};

export type PricingV52Model = {
  hasFigures: boolean;
  hasYearly: boolean;
  hasLaunchOffer: boolean;
  trialDays: number;
  hero: {
    eyebrow: string;
    headline: string;
    sub: string;
    launchStrip: string;
  };
  controls: {
    tabsLabel: string;
    tabs: { id: PricingTab; label: string }[];
    audienceTabs: { id: PricingAudience; label: string }[];
    billingLabel: string;
    monthlyLabel: string;
    yearlyLabel: string;
    yearlyBadge: string;
    highlightedBadge: string;
    pickIfLabel: string;
    comingSoonLabel: string;
  };
  cards: Record<PricingTab, PricingV52Card[]> & {
    builders: PricingV52Card[];
  };
  buildersScaleNote: {
    lead: string;
    ctaLabel: string;
  };
  underPaid: string[];
  launchTable: {
    headline: string;
    columns: [string, string, string];
    rows: { name: string; usual: string; launch: string }[];
    note: string;
  } | null;
  which: {
    headline: string;
    rows: { who: string; plan: string; tab: PricingTab; cardId: string }[];
    compareLink: string;
  };
  compare: {
    headline: string;
    featureLabel: string;
    includedLabel: string;
    notIncludedLabel: string;
    unlimitedLabel: string;
    expandAll: string;
    collapseAll: string;
    builders: CompareTableData;
    companies: CompareTableData;
  };
  limits: {
    eyebrow: string;
    headline: string;
    points: string[];
    trialTitle: string;
    trialColumns: [string, string, string, string];
    trialRows: [string, string, string, string][];
  };
  addOns: {
    headline: string;
    sub: string;
    items: AddonCard[];
    packNote: string;
  };
  billing: {
    headline: string;
    rows: { term: string; detail: string }[];
  };
  faq: {
    headline: string;
    groups: { title: string; items: { q: string; a: string }[] }[];
  };
  lastCall: {
    eyebrow: string;
    headline: string;
    sub: string;
    studioCta: { label: string; href: string };
    companyCta: { label: string; href: string };
    note: string;
  };
};

export function buildPricingV52(locale: Locale, plans: BillingPlans | null): PricingV52Model {
  const ar = locale === "ar";
  const cur = plans?.currency ?? "usd";
  const trialDays = plans?.trialDays ?? 14;
  const pct = plans?.launchOffer?.percentOff ?? plans?.launchTerms?.percentOff ?? 30;
  const offerMonths = plans?.launchOffer?.months ?? plans?.launchTerms?.months ?? 3;
  const hasLaunchOffer = Boolean(plans?.launchOffer);

  const fl = plans?.types.freelancer;
  const st = plans?.types.studio;
  const co = plans?.types.company;

  const hasFigures = Boolean(plans && fl && st && co);
  const hasYearly = Boolean(yearlyOnSale(fl) && yearlyOnSale(st) && yearlyOnSale(co));

  const m = (cents: number | undefined) => (cents !== undefined ? formatMoney(cents, cur) : null);
  const mp = (cents: number | undefined) => (cents !== undefined ? moneyInProse(cents, cur, locale) : null);

  const flBrands = fl?.limits.brands ?? 3;
  const stBrands = st?.limits.brands ?? 10;
  const stMembers = st?.limits.editors !== null && st?.limits.editors !== undefined ? st.limits.editors + 1 : 5;
  const coEditors = co?.limits.editors ?? 5;
  const freeBrands = plans?.free.brands ?? 1;
  const freeCompanyEditors = plans?.free.editorsByType?.company ?? 1;

  // Live AI numbers from backend payload (with v5.2 fallbacks if backend omits `ai`).
  const aiFree = plans?.ai?.free;
  const aiFl = plans?.ai?.freelancer;
  const aiSt = plans?.ai?.studio;
  const aiCoFree = plans?.ai?.company_free;
  const aiCo = plans?.ai?.company;

  const n = (v: number | null | undefined, fallback: number) => fmtNum(v ?? fallback);

  // Addon prices live from backend when present.
  const addonBrands = st?.addons?.brands;
  const addonSeat = st?.addons?.seats;
  const addonCoEditor = co?.addons?.editors;
  const extraBrandsCount = addonBrands?.adds ?? 5;
  const extraBrandsPrice = m(addonBrands?.monthly);
  const extraSeatPrice = m(addonSeat?.monthly);
  const extraCoEditorPrice = m(addonCoEditor?.monthly);
  const extraCoBrandPrice = m(co?.monthly);

  const extraBrandsProse = mp(addonBrands?.monthly);
  const extraSeatProse = mp(addonSeat?.monthly);
  const extraCoBrandProse = mp(co?.monthly);

  const launchNoteFor = (cents: number | undefined) => {
    if (!hasLaunchOffer || cents === undefined) return null;
    return launchPriceLine(locale, formatMoney(discountCents(cents, pct), cur), offerMonths);
  };

  // Cards ─────────────────────────────────────────────────────────────────────
  const freeBuildersCard: PricingV52Card = {
    id: "free",
    name: ar ? "المجانية" : "Free",
    line: ar ? "ابدأ مشروعك الأول مجاناً." : "Start your first project free.",
    free: true,
    monthlyPrice: ar ? "مجاناً" : "Free",
    monthlyUnit: "",
    yearlyPrice: ar ? "مجاناً" : "Free",
    yearlyUnit: "",
    yearlySubline: null,
    launchMonthlyNote: null,
    pickIf: ar ? "تريد أن تجرّب ماركيوس على مشروع واحد." : "You want to try Markyos on one project.",
    bullets: ar
      ? [
          freeBrands === 1 ? "براند نشط واحد" : `${freeBrands} براندات نشطة`,
          "مشروع جديد كل 30 يوماً",
          "استبيانات اكتشاف بلا حدود",
          "تحليل أول مجاني للمشروع",
          `${n(aiFree?.section_copy, 5)} نصوص لأقسام الدليل`,
          `${n(aiFree?.mockup, 3)} موك اب بالذكاء الاصطناعي`,
          "شارة «صُنع بماركيوس» ظاهرة",
        ]
      : [
          `${freeBrands} active brand`,
          "1 new project every 30 days",
          "Unlimited discovery forms",
          "Free first analysis",
          `${n(aiFree?.section_copy, 5)} guideline section drafts`,
          `${n(aiFree?.mockup, 3)} AI mockups`,
          "\"Made with Markyos\" badge shown",
        ],
    cta: { label: ar ? "ابدأ مجاناً" : "Start free", href: signup("freelancer") },
  };

  const freelancerCard: PricingV52Card = {
    id: "freelancer",
    name: ar ? "مستقل" : "Freelancer",
    line: ar ? "تعمل وحدك، وعملاؤك كُثر." : "You work alone. Your clients don't.",
    highlighted: true,
    monthlyPrice: m(fl?.monthly),
    monthlyUnit: ar ? "شهرياً" : "/ month",
    yearlyPrice: m(yearlyOnSale(fl)),
    yearlyUnit: ar ? "سنوياً" : "/ year",
    yearlySubline:
      fl?.monthly && yearlyOnSale(fl)
        ? ar
          ? `${formatMoney(fl.monthly, cur)} شهرياً · ${formatMoney(yearlyOnSale(fl) ?? 0, cur)} سنوياً`
          : `${formatMoney(fl.monthly, cur)}/mo · ${formatMoney(yearlyOnSale(fl) ?? 0, cur)}/yr`
        : null,
    launchMonthlyNote: launchNoteFor(fl?.monthly),
    pickIf: ar
      ? "تعمل وحدك مع عميل إلى ثلاثة في الوقت نفسه."
      : "You work alone, with one to three clients at a time.",
    bullets: ar
      ? [
          `حتى ${flBrands} براندات نشطة`,
          `${n(aiFl?.expert, 40)} رسالة للمساعد الاستراتيجي`,
          `${n(aiFl?.section_copy, 30)} نصاً لأقسام الدليل`,
          `${n(aiFl?.mockup, 15)} موك اب بالذكاء الاصطناعي`,
          "بلا شارة «صُنع بماركيوس»",
        ]
      : [
          `Up to ${flBrands} active brands`,
          `${n(aiFl?.expert, 40)} strategy assistant messages`,
          `${n(aiFl?.section_copy, 30)} guideline section drafts`,
          `${n(aiFl?.mockup, 15)} AI mockups`,
          "No \"Made with Markyos\" badge",
        ],
    cta: { label: ar ? `جرّب ${trialDays} يوماً مجاناً` : `Try ${trialDays} days free`, href: signup("freelancer") },
  };

  const studioCard = (highlighted: boolean): PricingV52Card => ({
    id: "studio",
    name: ar ? "استوديو" : "Studio",
    line: ar ? "فريقك يبني، وعملاؤك يستلمون." : "Your team builds. Your clients take over.",
    highlighted,
    monthlyPrice: m(st?.monthly),
    monthlyUnit: ar ? "شهرياً" : "/ month",
    yearlyPrice: m(yearlyOnSale(st)),
    yearlyUnit: ar ? "سنوياً" : "/ year",
    yearlySubline:
      st?.monthly && yearlyOnSale(st)
        ? ar
          ? `${formatMoney(st.monthly, cur)} شهرياً · ${formatMoney(yearlyOnSale(st) ?? 0, cur)} سنوياً`
          : `${formatMoney(st.monthly, cur)}/mo · ${formatMoney(yearlyOnSale(st) ?? 0, cur)}/yr`
        : null,
    launchMonthlyNote: launchNoteFor(st?.monthly),
    pickIf: ar
      ? `معك فريق حتى ${stMembers} أعضاء، ومشاريعك حتى ${stBrands}.`
      : `You have a team of up to ${stMembers}, and up to ${stBrands} live brands.`,
    bullets: ar
      ? [
          `حتى ${stBrands} براندات نشطة، والمسلّمة لا تُحتسب`,
          `${stMembers} أعضاء`,
          `${n(aiSt?.expert, 150)} رسالة للمساعد الاستراتيجي`,
          `${n(aiSt?.section_copy, 100)} نص لأقسام الدليل`,
          `${n(aiSt?.mockup, 40)} موك اب بالذكاء الاصطناعي`,
          "نطاق خاص قبل التسليم، قريباً",
        ]
      : [
          `Up to ${stBrands} active brands; handed off ones don't count`,
          `${stMembers} members`,
          `${n(aiSt?.expert, 150)} strategy assistant messages`,
          `${n(aiSt?.section_copy, 100)} guideline section drafts`,
          `${n(aiSt?.mockup, 40)} AI mockups`,
          "Custom domain before handoff, coming soon",
        ],
    cta: { label: ar ? `جرّب ${trialDays} يوماً مجاناً` : `Try ${trialDays} days free`, href: signup("studio") },
  });

  const biggerTeamCard: PricingV52Card = {
    id: "bigger-team",
    name: ar ? "فريق أكبر" : "Bigger team",
    line: ar ? "فريقك يكبر؟ الاستوديو يكبر معه." : "Team growing? Studio grows with it.",
    monthlyPrice: m(st?.monthly),
    monthlyUnit: ar ? "شهرياً + إضافات" : "/ month + add-ons",
    yearlyPrice: m(yearlyOnSale(st)),
    yearlyUnit: ar ? "سنوياً + إضافات" : "/ year + add-ons",
    yearlySubline: ar ? "خطة الاستوديو مع إضافات شهرية مرنة" : "Studio plan plus flexible monthly add-ons",
    launchMonthlyNote: null,
    pickIf: ar
      ? `معك أكثر من ${stMembers} أعضاء أو أكثر من ${stBrands} براندات نشطة.`
      : `You have more than ${stMembers} members or more than ${stBrands} live brands.`,
    bullets: ar
      ? [
          extraBrandsProse
            ? `${extraBrandsCount} براندات نشطة و50 جيجابايت إضافية بـ ${extraBrandsProse} شهرياً`
            : `${extraBrandsCount} براندات نشطة و50 جيجابايت إضافية`,
          extraSeatProse ? `عضو إضافي بـ ${extraSeatProse} شهرياً` : "عضو إضافي شهرياً",
          "حزمة نبيه الإضافية (100 مهمة كتابة و60 رسالة للمساعد)",
          "حزمة موك اب الإضافية (60 موك اب)",
        ]
      : [
          extraBrandsPrice
            ? `+${extraBrandsCount} active brands and 50 GB for ${extraBrandsPrice} a month`
            : `+${extraBrandsCount} active brands and 50 GB add-on`,
          extraSeatPrice ? `Extra member for ${extraSeatPrice} a month` : "Extra member monthly add-on",
          "Nabeeh pack (100 writing tasks + 60 assistant messages)",
          "Mockup pack (60 AI mockups)",
        ],
    cta: { label: ar ? `جرّب الاستوديو ${trialDays} يوماً` : `Try Studio for ${trialDays} days`, href: signup("studio") },
  };

  const companyFreeCard: PricingV52Card = {
    id: "company-free",
    name: ar ? "الشركات المجانية" : "Company Free",
    line: ar ? "براندك في مكان واحد، مجاناً." : "Your brand in one place, free.",
    free: true,
    monthlyPrice: ar ? "مجاناً" : "Free",
    monthlyUnit: "",
    yearlyPrice: ar ? "مجاناً" : "Free",
    yearlyUnit: "",
    yearlySubline: null,
    launchMonthlyNote: null,
    pickIf: ar
      ? "استلمت براندك من استوديو، أو تريد أن تجرّب."
      : "Your studio handed you the brand, or you want to try it.",
    bullets: ar
      ? [
          "براند واحد",
          `محرّر واحد (${freeCompanyEditors}) و25 مشاهداً`,
          `${n(aiCoFree?.quick_check, 25)} مراجعة نبرة سريعة`,
          `${n(aiCoFree?.ask, 20)} سؤالاً لـ«اسأل براندك»`,
          `${n(aiCoFree?.writing, 5)} مراجعات معمّقة أو إعادة صياغة أو ترجمة`,
          "شارة «صُنع بماركيوس» ظاهرة",
        ]
      : [
          "1 brand",
          `${freeCompanyEditors} editor and 25 viewers`,
          `${n(aiCoFree?.quick_check, 25)} quick tone checks`,
          `${n(aiCoFree?.ask, 20)} Ask the Brand questions`,
          `${n(aiCoFree?.writing, 5)} deep checks, rewrites or translations`,
          "\"Made with Markyos\" badge shown",
        ],
    cta: { label: ar ? "ابدأ مجاناً" : "Start free", href: signup("company") },
  };

  const companyCard: PricingV52Card = {
    id: "company",
    name: ar ? "شركة" : "Company",
    line: ar ? "شركتك كلها، بصوت واحد." : "Your whole company, one voice.",
    highlighted: true,
    monthlyPrice: m(co?.monthly),
    monthlyUnit: ar ? "شهرياً لكل براند" : "/ month per brand",
    yearlyPrice: m(yearlyOnSale(co)),
    yearlyUnit: ar ? "سنوياً لكل براند" : "/ year per brand",
    yearlySubline:
      co?.monthly && yearlyOnSale(co)
        ? ar
          ? `${formatMoney(co.monthly, cur)} شهرياً · ${formatMoney(yearlyOnSale(co) ?? 0, cur)} سنوياً`
          : `${formatMoney(co.monthly, cur)}/mo · ${formatMoney(yearlyOnSale(co) ?? 0, cur)}/yr`
        : null,
    launchMonthlyNote: launchNoteFor(co?.monthly),
    pickIf: ar
      ? "تدير براند شركتك، وتريد أن يستعمله الجميع."
      : "You run your company's brand and want everyone to use it.",
    bullets: ar
      ? [
          `${coEditors} محرّرين لكل براند ومشاهدون بلا حدود`,
          `${n(aiCo?.quick_check, 1000)} مراجعة نبرة سريعة`,
          `${n(aiCo?.ask, 500)} سؤال لـ«اسأل براندك»`,
          `${n(aiCo?.writing, 80)} مراجعة معمّقة أو إعادة صياغة أو ترجمة`,
          "نطاق خاص، قريباً",
          "دعوة استوديو مجاناً",
        ]
      : [
          `${coEditors} editors per brand, unlimited viewers`,
          `${n(aiCo?.quick_check, 1000)} quick tone checks`,
          `${n(aiCo?.ask, 500)} Ask the Brand questions`,
          `${n(aiCo?.writing, 80)} deep checks, rewrites or translations`,
          "Custom domain, coming soon",
          "Invite your studio for free",
        ],
    cta: { label: ar ? `جرّب ${trialDays} يوماً مجاناً` : `Try ${trialDays} days free`, href: signup("company") },
  };

  const enterpriseCard: PricingV52Card = {
    id: "enterprise",
    name: ar ? "المؤسسات" : "Enterprise",
    line: ar ? "لعدة براندات وفرق كبيرة." : "For many brands and large teams.",
    comingSoon: true,
    monthlyPrice: null,
    monthlyUnit: "",
    yearlyPrice: null,
    yearlyUnit: "",
    yearlySubline: null,
    launchMonthlyNote: null,
    bullets: ar
      ? ["دخول موحّد (SSO)", "لوحة صحة البراند", "دعم مخصّص"]
      : ["Single sign-on", "Brand health dashboard", "Dedicated support"],
    cta: { label: ar ? "انضم لقائمة الانتظار" : "Join the waitlist", href: "/contact?topic=sales" },
  };

  // Comparison tables ─────────────────────────────────────────────────────────
  const chk: CompareCell = { kind: "check" };
  const blk: CompareCell = { kind: "blank" };
  const inf: CompareCell = { kind: "infinity" };
  const txt = (value: string, strong?: boolean): CompareCell => ({ kind: "text", value, strong });

  const buildersTable: CompareTableData = {
    id: "builders",
    title: ar ? "المستقلون والاستوديوهات" : "Freelancers and Studios",
    columns: [
      { id: "free", name: freeBuildersCard.name, monthly: freeBuildersCard.monthlyPrice, yearly: freeBuildersCard.yearlyPrice, unit: "", cta: freeBuildersCard.cta },
      { id: "freelancer", name: freelancerCard.name, monthly: freelancerCard.monthlyPrice, yearly: freelancerCard.yearlyPrice, unit: ar ? "شهرياً" : "/mo", highlighted: true, cta: freelancerCard.cta },
      { id: "studio", name: ar ? "استوديو" : "Studio", monthly: m(st?.monthly), yearly: m(yearlyOnSale(st)), unit: ar ? "شهرياً" : "/mo", cta: studioCard(false).cta },
    ],
    groups: [
      {
        title: ar ? "العمل" : "Work",
        rows: [
          { label: ar ? "البراندات النشطة" : "Active brands", cells: [txt(String(freeBrands)), txt(String(flBrands), true), txt(String(stBrands))] },
          { label: ar ? "مشاريع جديدة كل 30 يوماً" : "New projects every 30 days", cells: [txt("1"), txt(String(flBrands)), txt(String(stBrands))] },
          { label: ar ? "المقاعد" : "Seats", cells: [txt("1"), txt("1"), txt(String(stMembers))] },
          { label: ar ? "التخزين" : "Storage", cells: [txt("2 GB"), txt("20 GB"), txt("100 GB")] },
          { label: ar ? "ضيوف من العملاء" : "Client guests", cells: [inf, inf, inf] },
        ],
      },
      {
        title: ar ? "اكتشف وابنِ" : "Discover and build",
        rows: [
          { label: ar ? "استبيانات الاكتشاف والإجابات" : "Discovery forms and answers", cells: [inf, inf, inf] },
          { label: ar ? "مركز الاستراتيجية باللغتين" : "Bilingual strategy hub", cells: [chk, chk, chk] },
          { label: ar ? "مركز الأصول واستلام الملفات" : "Asset library and file intake", cells: [chk, chk, chk] },
          { label: ar ? "تصاميم موقع الدليل" : "Guideline site looks", cells: [txt("2"), txt("8"), txt("8")] },
          { label: ar ? "لوحة الاستوديو ومسار المشروع" : "Studio board and project path", cells: [chk, chk, chk] },
          // Department pages are on every plan (Notion plan limits, 12 Dec 2026).
          { label: ar ? "صفحات الأقسام" : "Department pages", cells: [chk, chk, chk] },
          { label: ar ? "لوحات الإلهام" : "Moodboards", soon: true, cells: [{ kind: "soon" }, { kind: "soon" }, { kind: "soon" }] },
        ],
      },
      {
        title: ar ? "النشر والتسليم" : "Publish and hand off",
        rows: [
          { label: ar ? "شارة «صُنع بماركيوس»" : "\"Made with Markyos\" badge", cells: [chk, blk, blk] },
          { label: ar ? "كلمة مرور للمركز" : "Hub password", cells: [blk, chk, chk] },
          { label: ar ? "نطاق خاص قبل التسليم" : "Custom domain before handoff", soon: true, cells: [blk, blk, { kind: "soon" }] },
          { label: ar ? "التسليم ونقل الملكية" : "Handoff and ownership transfer", cells: [chk, chk, chk] },
        ],
      },
      {
        title: ar ? "المساعد نبيه، شهرياً" : "Nabeeh, each month",
        rows: [
          { label: ar ? "التحليل الأول لكل مشروع جديد" : "First analysis on every new project", cells: [txt(n(aiFree?.analysis_first, 1)), txt(ar ? `حتى ${n(aiFl?.analysis_first, 3)}` : `Up to ${n(aiFl?.analysis_first, 3)}`), txt(ar ? `حتى ${n(aiSt?.analysis_first, 10)}` : `Up to ${n(aiSt?.analysis_first, 10)}`)] },
          { label: ar ? "إعادة التحليل" : "Analysis re-runs", cells: [blk, txt(n(aiFl?.analysis_rerun, 5)), txt(n(aiSt?.analysis_rerun, 15))] },
          { label: ar ? "نص أقسام الدليل" : "Guideline section drafts", cells: [txt(n(aiFree?.section_copy, 5)), txt(n(aiFl?.section_copy, 30)), txt(n(aiSt?.section_copy, 100))] },
          { label: ar ? "رسائل المساعد الاستراتيجي" : "Strategy assistant messages", cells: [blk, txt(n(aiFl?.expert, 40)), txt(n(aiSt?.expert, 150))] },
          { label: ar ? "موك اب بالذكاء الاصطناعي" : "AI mockups", cells: [txt(n(aiFree?.mockup, 3)), txt(n(aiFl?.mockup, 15)), txt(n(aiSt?.mockup, 40))] },
          { label: ar ? "موصّل الذكاء الاصطناعي" : "AI Connector", cells: [blk, chk, chk] },
        ],
      },
      {
        title: ar ? "إضافات" : "Add-ons",
        rows: [
          { label: ar ? "عضو إضافي" : "Extra member", cells: [blk, blk, txt(extraSeatPrice ? `${extraSeatPrice} ${ar ? "شهرياً" : "/mo"}` : ar ? "متاح" : "Available")] },
          { label: ar ? `${extraBrandsCount} براندات نشطة و50 جيجابايت` : `${extraBrandsCount} more active brands and 50 GB`, cells: [blk, blk, txt(extraBrandsPrice ? `${extraBrandsPrice} ${ar ? "شهرياً" : "/mo"}` : ar ? "متاح" : "Available")] },
          { label: ar ? "حزمة نبيه" : "Nabeeh pack", cells: [blk, chk, chk] },
          { label: ar ? "حزمة الموك اب" : "Mockup pack", cells: [blk, chk, chk] },
        ],
      },
    ],
  };

  const companiesTable: CompareTableData = {
    id: "companies",
    title: ar ? "الشركات" : "Companies",
    columns: [
      { id: "company-free", name: companyFreeCard.name, monthly: companyFreeCard.monthlyPrice, yearly: companyFreeCard.yearlyPrice, unit: "", cta: companyFreeCard.cta },
      { id: "company", name: companyCard.name, monthly: companyCard.monthlyPrice, yearly: companyCard.yearlyPrice, unit: ar ? "شهرياً لكل براند" : "/mo per brand", highlighted: true, cta: companyCard.cta },
    ],
    groups: [
      {
        title: ar ? "العمل" : "Work",
        rows: [
          { label: ar ? "البراندات" : "Brands", cells: [txt("1"), txt(extraCoBrandPrice ? (ar ? `1، وكل إضافي ${extraCoBrandPrice}` : `1, each extra ${extraCoBrandPrice}`) : "1+")] },
          { label: ar ? "المحرّرون" : "Editors", cells: [txt(String(freeCompanyEditors)), txt(extraCoEditorPrice ? (ar ? `${coEditors} لكل براند، والإضافي ${extraCoEditorPrice}` : `${coEditors} per brand, each extra ${extraCoEditorPrice}`) : String(coEditors))] },
          { label: ar ? "المشاهدون" : "Viewers", cells: [txt("25"), inf] },
          { label: ar ? "استوديو متعاون" : "Studio collaborator", cells: [txt("1"), txt("1")] },
          { label: ar ? "التخزين" : "Storage", cells: [txt("2 GB"), txt(ar ? "25 GB لكل براند" : "25 GB per brand")] },
        ],
      },
      {
        title: ar ? "ابنِ" : "Build",
        rows: [
          { label: ar ? "مركز الأصول واستلام الملفات" : "Asset library and file intake", cells: [chk, chk] },
          { label: ar ? "مركز الاستراتيجية باللغتين" : "Bilingual strategy hub", cells: [chk, chk] },
          { label: ar ? "صوت البراند وقاموس المصطلحات" : "Brand voice and term base", cells: [chk, chk] },
          { label: ar ? "استبيان القيادة" : "Leadership questionnaire", cells: [chk, chk] },
          { label: ar ? "تصاميم موقع الدليل" : "Guideline site looks", cells: [txt("2"), txt("8")] },
          { label: ar ? "لوحات الإلهام والتوجيه الفني" : "Moodboards and art direction", soon: true, cells: [blk, { kind: "soon" }] },
          // Department pages are on every plan (Notion plan limits); the playbook
          // extras (voice dial, key messages) are still coming, on the roadmap.
          { label: ar ? "صفحات الأقسام" : "Department pages", cells: [chk, chk] },
        ],
      },
      {
        title: ar ? "النشر والمشاركة" : "Publish and share",
        rows: [
          { label: ar ? "شارة «صُنع بماركيوس»" : "\"Made with Markyos\" badge", cells: [chk, blk] },
          { label: ar ? "كلمة مرور للمركز" : "Hub password", cells: [blk, chk] },
          { label: ar ? "نطاق خاص" : "Custom domain", soon: true, cells: [blk, { kind: "soon" }] },
          { label: ar ? "روابط الشركاء" : "Partner links", cells: [txt(ar ? "للعرض" : "View only"), txt(ar ? "بموعد وكلمة مرور" : "Expiry and password")] },
          { label: ar ? "دعوة استوديو دون أن يُحتسب محرّراً" : "Invite a studio, not counted as an editor", cells: [chk, chk] },
        ],
      },
      {
        title: ar ? "المساعد نبيه، شهرياً لكل براند" : "Nabeeh, each month, per brand",
        rows: [
          { label: ar ? "تقرير التوافق الأول" : "First alignment report", cells: [chk, chk] },
          { label: ar ? "إعادة تقرير التوافق" : "Alignment report re-runs", cells: [blk, txt(n(aiCo?.analysis_rerun, 3))] },
          { label: ar ? "مراجعات نبرة سريعة" : "Quick tone checks", cells: [txt(n(aiCoFree?.quick_check, 25)), txt(n(aiCo?.quick_check, 1000), true)] },
          { label: ar ? "«اسأل براندك»" : "Ask the Brand", cells: [txt(n(aiCoFree?.ask, 20)), txt(n(aiCo?.ask, 500), true)] },
          { label: ar ? "مراجعة معمّقة، وإعادة صياغة، وترجمة بصوت البراند" : "Deep check, rewrite, translate in your voice", cells: [txt(n(aiCoFree?.writing, 5)), txt(n(aiCo?.writing, 80))] },
          { label: ar ? "رسائل المساعد الاستراتيجي" : "Strategy assistant messages", cells: [blk, txt(n(aiCo?.expert, 50))] },
          { label: ar ? "موك اب بالذكاء الاصطناعي" : "AI mockups", cells: [txt(n(aiCoFree?.mockup, 3)), txt(n(aiCo?.mockup, 30))] },
          { label: ar ? "المشاهدون يراجعون كتاباتهم" : "Viewers check their own writing", cells: [blk, chk] },
          { label: ar ? "موصّل الذكاء الاصطناعي" : "AI Connector", cells: [blk, chk] },
        ],
      },
      {
        title: ar ? "إضافات" : "Add-ons",
        rows: [
          { label: ar ? "براند إضافي" : "Extra brand", cells: [blk, txt(extraCoBrandPrice ? `${extraCoBrandPrice} ${ar ? "شهرياً" : "/mo"}` : ar ? "متاح" : "Available")] },
          { label: ar ? "محرّر إضافي" : "Extra editor", cells: [blk, txt(extraCoEditorPrice ? `${extraCoEditorPrice} ${ar ? "شهرياً" : "/mo"}` : ar ? "متاح" : "Available")] },
          { label: ar ? "حزمة نبيه" : "Nabeeh pack", cells: [blk, chk] },
          { label: ar ? "حزمة الموك اب" : "Mockup pack", cells: [blk, chk] },
        ],
      },
    ],
  };

  // Add-ons ───────────────────────────────────────────────────────────────────
  const addOnItems: AddonCard[] = [
    {
      id: "extra-seat",
      name: ar ? "عضو إضافي" : "Extra member",
      detail: ar ? "مصمم أو استراتيجي إضافي في الاستوديو." : "One more designer or strategist in your workspace.",
      price: extraSeatPrice,
      cadence: ar ? "شهرياً" : "/ month",
      tabs: ["freelancers", "studios"],
    },
    {
      id: "extra-brands",
      name: ar ? `${extraBrandsCount} براندات نشطة و50 جيجابايت` : `${extraBrandsCount} more active brands and 50 GB`,
      detail: ar ? "مساحة أكبر لمشاريع عملاء جارية معاً." : "More room for active client projects running in parallel.",
      price: extraBrandsPrice,
      cadence: ar ? "شهرياً" : "/ month",
      tabs: ["freelancers", "studios"],
    },
    {
      id: "extra-company-brand",
      name: ar ? "براند إضافي" : "Extra brand",
      detail: ar ? "براند مستقل بحدوده ومحرّريه ومشاهديه بلا حدود." : "A separate brand with its own limits, editors, and unlimited viewers.",
      price: extraCoBrandPrice,
      cadence: ar ? "شهرياً" : "/ month",
      tabs: ["companies"],
    },
    {
      id: "extra-company-editor",
      name: ar ? "محرّر إضافي" : "Extra editor",
      detail: ar ? "لمن يحتاج أكثر من 5 محرّرين على براند واحد." : "When a brand needs more than 5 editors.",
      price: extraCoEditorPrice,
      cadence: ar ? "شهرياً" : "/ month",
      tabs: ["companies"],
    },
    {
      id: "nabeeh-pack",
      name: ar ? "حزمة نبيه" : "Nabeeh pack",
      detail: ar ? "100 مهمة كتابة و60 رسالة استراتيجية بعد حدّك الشهري." : "100 writing tasks and 60 assistant messages after your monthly limit.",
      price: null,
      cadence: ar ? "تُشترى مرة واحدة · صالحة 12 شهراً" : "One-time pack · valid 12 months",
      tabs: ["freelancers", "studios", "companies"],
      isPack: true,
    },
    {
      id: "mockup-pack",
      name: ar ? "حزمة موك اب" : "Mockup pack",
      detail: ar ? "60 موك اب بهويتك المعتمدة بعد حدّك الشهري." : "60 AI mockups with your approved assets after your monthly limit.",
      price: null,
      cadence: ar ? "تُشترى مرة واحدة · صالحة 12 شهراً" : "One-time pack · valid 12 months",
      tabs: ["freelancers", "studios", "companies"],
      isPack: true,
    },
  ];

  // Launch offer table (live when backend sets launchOffer) ───────────────────
  const launchTable =
    hasLaunchOffer && fl && st && co
      ? {
          headline: launchOfferLine(locale, pct, offerMonths),
          columns: (ar
            ? ["الباقة", "السعر المعتاد", `سعر الإطلاق لأول ${offerMonths} أشهر`]
            : ["Plan", "Usual price", `Launch price, first ${offerMonths} months`]) as [string, string, string],
          rows: [
            { name: ar ? "مستقل" : "Freelancer", usual: formatMoney(fl.monthly, cur), launch: formatMoney(discountCents(fl.monthly, pct), cur) },
            { name: ar ? "استوديو" : "Studio", usual: formatMoney(st.monthly, cur), launch: formatMoney(discountCents(st.monthly, pct), cur) },
            { name: ar ? "شركة (لكل براند)" : "Company (per brand)", usual: formatMoney(co.monthly, cur), launch: formatMoney(discountCents(co.monthly, pct), cur) },
          ],
          note: ar
            ? "للاشتراك الشهري فقط، ومرة واحدة لكل مساحة عمل. لا يشمل الإضافات أو الحزم."
            : "Monthly plans only, one use per workspace. Does not apply to add-ons or packs.",
        }
      : null;

  return {
    hasFigures,
    hasYearly,
    hasLaunchOffer,
    trialDays,
    hero: {
      eyebrow: ar ? "الأسعار والباقات" : "Pricing and plans",
      headline: ar ? "اختر الباقة حسب طريقة عملك" : "Choose a plan for the way you work",
      sub: ar
        ? `جرّب أي باقة مدفوعة ${trialDays} يوماً دون بطاقة. إذا لم تشترك، تنتقل إلى المجانية مع الاحتفاظ بعملك.`
        : `Try any paid plan for ${trialDays} days without a card. If you don't subscribe, you keep your work on Free.`,
      launchStrip: launchOfferLine(locale, pct, offerMonths),
    },
    controls: {
      tabsLabel: ar ? "اختر طريقة عملك" : "Choose how you work",
      tabs: [
        { id: "freelancers", label: ar ? "المستقلون" : "Freelancers" },
        { id: "studios", label: ar ? "الاستوديوهات" : "Studios" },
        { id: "companies", label: ar ? "الشركات" : "Companies" },
      ],
      audienceTabs: [
        { id: "builders", label: ar ? "للاستوديوهات والمستقلين" : "Studios and freelancers" },
        { id: "companies", label: ar ? "للشركات" : "Companies" },
      ],
      billingLabel: ar ? "دورة الفوترة" : "Billing cycle",
      monthlyLabel: ar ? "شهرياً" : "Monthly",
      yearlyLabel: ar ? "سنوياً" : "Yearly",
      yearlyBadge: ar ? "شهران مجاناً" : "2 months free",
      highlightedBadge: ar ? "الأنسب" : "Recommended",
      pickIfLabel: ar ? "تناسبك إن" : "Pick it if",
      comingSoonLabel: ar ? "قريباً" : "Coming soon",
    },
    cards: {
      freelancers: [freeBuildersCard, freelancerCard, studioCard(false)],
      studios: [freeBuildersCard, studioCard(true), biggerTeamCard],
      companies: [companyFreeCard, companyCard, enterpriseCard],
      builders: [
        freeBuildersCard,
        { ...freelancerCard, highlighted: false },
        studioCard(true),
      ],
    },
    buildersScaleNote: {
      lead: ar
        ? `فريقك أكبر من ${stMembers} أعضاء أو أكثر من ${stBrands} براندات نشطة؟ توسّع من باقة الاستوديو بإضافات شهرية مرنة.`
        : `More than ${stMembers} members or ${stBrands} active brands? Scale Studio with flexible monthly add-ons.`,
      ctaLabel: ar ? "شاهد الإضافات" : "See add-ons",
    },
    underPaid: ar
      ? [
          `بدون بطاقة. بعد ${trialDays} يوماً تنتقل للمجانية، ولا يُحذف شيء.`,
          ...(hasLaunchOffer ? [launchOfferLine(locale, pct, offerMonths)] : []),
          ...(hasYearly ? ["السنوي: شهران مجاناً."] : []),
        ]
      : [
          `No card needed. After ${trialDays} days you move to Free. Nothing is deleted.`,
          // Only what checkout sells right now (/billing/plans/).
          ...(hasLaunchOffer ? [launchOfferLine(locale, pct, offerMonths)] : []),
          ...(hasYearly ? ["Yearly: two months free."] : []),
        ],
    launchTable,
    which: {
      headline: ar ? "أيّ باقة تناسبك؟" : "Which plan is yours?",
      rows: [
        {
          who: ar ? "تجرّب ماركيوس على مشروع واحد" : "Trying Markyos on one project",
          plan: ar ? "المجانية" : "Free",
          tab: "freelancers",
          cardId: "free",
        },
        {
          who: ar ? "تعمل وحدك مع عميل إلى ثلاثة" : "Working alone with one to three clients",
          plan: ar ? "مستقل" : "Freelancer",
          tab: "freelancers",
          cardId: "freelancer",
        },
        {
          who: ar ? `معك فريق حتى ${stMembers}، وحتى ${stBrands} براندات` : `A team of up to ${stMembers}, and up to ${stBrands} brands`,
          plan: ar ? "استوديو" : "Studio",
          tab: "studios",
          cardId: "studio",
        },
        {
          who: ar ? "فريقك أكبر من ذلك" : "A bigger team than that",
          plan: ar ? "الاستوديو مع الإضافات" : "Studio with add-ons",
          tab: "studios",
          cardId: "bigger-team",
        },
        {
          who: ar ? "استلمت براندك من استوديو، أو تجرّب" : "Your studio handed you the brand, or you're trying it",
          plan: ar ? "الشركات المجانية" : "Company Free",
          tab: "companies",
          cardId: "company-free",
        },
        {
          who: ar ? "تدير براند شركتك مع فريقك" : "Running your company's brand with your team",
          plan: extraCoBrandProse
            ? ar
              ? `شركة، وكل براند إضافي ${extraCoBrandProse}`
              : `Company, with each extra brand at ${extraCoBrandProse}`
            : ar
              ? "شركة"
              : "Company",
          tab: "companies",
          cardId: "company",
        },
      ],
      compareLink: ar ? "قارن كل الحدود" : "Compare every limit",
    },
    compare: {
      headline: ar ? "كل حدّ، باقةً بباقة." : "Every limit, plan by plan.",
      featureLabel: ar ? "الميزة" : "Feature",
      includedLabel: ar ? "مشمول" : "Included",
      notIncludedLabel: ar ? "غير مشمول" : "Not included",
      unlimitedLabel: ar ? "بلا حدود" : "Unlimited",
      expandAll: ar ? "عرض كل المجموعات" : "Expand all",
      collapseAll: ar ? "طيّ المجموعات" : "Collapse all",
      builders: buildersTable,
      companies: companiesTable,
    },
    limits: {
      eyebrow: ar ? "حدود المساعد نبيه" : "How Nabeeh's limits work",
      headline: ar ? "لكل ميزة حدّها. ولا فاتورة مفاجئة." : "Every feature has its own limit. No surprise bills.",
      points: ar
        ? [
            "لكل ميزة حدّ شهري مستقل. إن انتهى، تتوقف وحدها وتعمل البقية.",
            "عند الوصول للحد، نُريك أرخص ترقية أو حزمة تحلّه فوراً.",
            "الحدود تتجدد شهرياً دون ترحيل.",
            "في باقة الشركة، لكل مشاهد سقف يومي يحمي رصيد الفريق.",
            "قراءة براندك عبر ChatGPT أو Claude من موصّل الذكاء الاصطناعي لا تُحتسب من الحدود.",
          ]
        : [
            "Each feature has its own monthly limit. If one runs out, the rest keep working.",
            "Hit a limit and we show the cheapest plan or pack to clear it.",
            "Limits reset monthly and don't roll over.",
            "On Company, viewers get a small daily cap so nobody drains the team pool.",
            "Reading your brand from ChatGPT or Claude via the AI Connector doesn't count against limits.",
          ],
      trialTitle: ar ? `حدود تجربة الـ ${trialDays} يوماً` : `During the ${trialDays} day trial`,
      trialColumns: ar
        ? ["حدّ التجربة", "مستقل", "استوديو", "شركة"]
        : ["Trial limit", "Freelancer", "Studio", "Company"],
      trialRows: ar
        ? [
            ["التحليل الأول وإعادة التحليل", "3 و2", "5 و3", "·"],
            ["إعادة تقرير التوافق", "·", "·", "1"],
            ["نص الأقسام أو مهام الكتابة", "15", "25", "20"],
            ["رسائل المساعد الاستراتيجي", "15", "40", "15"],
            ["موك اب بالذكاء الاصطناعي", "5", "10", "8"],
            ["مراجعات نبرة سريعة", "·", "·", "250"],
            ["«اسأل براندك»", "·", "·", "125"],
          ]
        : [
            ["First analyses and re-runs", "3 and 2", "5 and 3", "·"],
            ["Alignment report re-runs", "·", "·", "1"],
            ["Section drafts or writing tasks", "15", "25", "20"],
            ["Strategy assistant messages", "15", "40", "15"],
            ["AI mockups", "5", "10", "8"],
            ["Quick tone checks", "·", "·", "250"],
            ["Ask the Brand", "·", "·", "125"],
          ],
    },
    addOns: {
      headline: ar ? "حين تحتاج أكثر." : "When you need more.",
      sub: ar ? "الإضافات التي تناسب التبويب المختار أعلاه." : "Add-ons tailored to the tab selected above.",
      items: addOnItems,
      packNote: ar
        ? "الحزم صالحة 12 شهراً، للباقات المدفوعة، وتُستهلك بعد حدّك الشهري."
        : "Packs last 12 months, paid plans only, used after your monthly limit.",
    },
    billing: {
      headline: ar ? "دفعٌ واضح، وإلغاءٌ أوضح." : "Clear billing. Clearer cancelling.",
      rows: ar
        ? [
            { term: "العملة", detail: "الدولار الأمريكي، قبل ضريبة القيمة المضافة." },
            { term: "الدفع", detail: "عبر PayPal أو البطاقة. وبطاقات مدى قريباً." },
            ...(hasYearly ? [{ term: "السنوي", detail: "دفع مقدّم مع شهرين مجاناً." }] : []),
            { term: "الترقية", detail: "الحدود تفتح فوراً، والسعر الجديد من الفاتورة التالية." },
            { term: "الإلغاء والتخفيض", detail: "في أي وقت بنهاية الفترة. لا يُحذف شيء." },
            { term: "البرنامج التجريبي", detail: "سعرك ثابت 12 شهراً بعد الإطلاق." },
          ]
        : [
            { term: "Currency", detail: "US dollars, before VAT." },
            { term: "Payment", detail: "PayPal or card. Mada cards are coming soon." },
            ...(hasYearly ? [{ term: "Yearly", detail: "Paid upfront with two months free." }] : []),
            { term: "Upgrades", detail: "Limits open right away. The new price starts next cycle." },
            { term: "Cancel or downgrade", detail: "Anytime at period end. Nothing is deleted." },
            { term: "Beta pricing", detail: "Locked for 12 months after launch." },
          ],
    },
    faq: {
      headline: ar ? "أسئلة، وأجوبة قصيرة." : "Questions. Short answers.",
      groups: ar
        ? [
            {
              title: "الباقات",
              items: [
                { q: "ما البراند النشط؟", a: "براند تعمل عليه الآن. بعد تسليمه للعميل، لا يُحتسب عليك." },
                { q: "من يُحتسب محرّراً؟", a: "من يعدّل المحتوى فقط. المشاهدون بلا حدود ومجاناً." },
                { q: "أين فحص النبرة؟", a: "في باقة الشركة، لأنه لمن يكتب باسم البراند يومياً." },
                { q: "هل أحتاج استوديو؟", a: "لا. تبدأ الشركة وحدها مباشرة." },
              ],
            },
            {
              title: "التجربة والدفع",
              items: [
                { q: "هل أحتاج بطاقة للتجربة؟", a: "لا. تحتاجها فقط عند الاشتراك." },
                { q: "ماذا بعد الـ 14 يوماً؟", a: "تنتقل للمجانية دون حذف أي عمل، والزائد يصبح للقراءة فقط." },
                { q: "كيف أدفع؟", a: "عبر PayPal أو البطاقة بالدولار قبل الضريبة، ومدى قريباً." },
                ...(hasLaunchOffer && hasYearly
                  ? [{ q: "هل يشمل عرض الإطلاق السنوي؟", a: "لا. الخصم للاشتراك الشهري فقط، والسنوي فيه شهران مجاناً." }]
                  : []),
              ],
            },
            {
              title: "المساعد نبيه",
              items: [
                { q: "هل يصمّم المساعد نبيه الشعارات؟", a: "أبداً. يقرأ ويكتب فقط، والموك اب يستخدم أصولك المعتمدة." },
                { q: "إن انتهى حدّ ميزة؟", a: "تتوقف وحدها حتى الشهر التالي أو شراء حزمة. وتبقى البقية تعمل." },
                { q: "هل أربط ChatGPT أو Claude؟", a: "نعم، في الباقات المدفوعة. قراءة فقط، ولا تُحتسب من حدودك." },
              ],
            },
          ]
        : [
            {
              title: "Plans",
              items: [
                { q: "What is an active brand?", a: "One you're still building. Handed-off brands stop counting." },
                { q: "Who counts as an editor?", a: "Anyone who edits content. Viewers are unlimited and free." },
                { q: "Where is the tone check?", a: "On Company plans. It is built for teams writing as the brand every day." },
                { q: "Do I need a studio?", a: "No. Companies can start on their own." },
              ],
            },
            {
              title: "Trial and billing",
              items: [
                { q: "Do I need a card for the trial?", a: "No. Only when you subscribe." },
                { q: "What happens after the trial?", a: "You move to Free. Nothing is deleted, and extras become read only." },
                { q: "How do I pay?", a: "PayPal or card in US dollars, before VAT. Mada is coming soon." },
                // About both the offer and yearly: asked only while checkout sells both.
                ...(hasLaunchOffer && hasYearly
                  ? [{ q: "Does the launch offer apply to yearly?", a: "No. The discount is for monthly plans only. Yearly already includes two months free." }]
                  : []),
              ],
            },
            {
              title: "Nabeeh",
              items: [
                { q: "Does Nabeeh design logos?", a: "Never. It reads and drafts only. Mockups use your approved assets." },
                { q: "What if a feature hits its limit?", a: "Only that feature pauses until next month or a pack. The rest keep working." },
                { q: "Can I connect ChatGPT or Claude?", a: "Yes, on paid plans. Read only, and it never counts against your limits." },
              ],
            },
          ],
    },
    lastCall: {
      eyebrow: ar ? "ابدأ اليوم" : "Start today",
      headline: ar ? "ابدأ مجاناً. ادفع حين يبدأ العمل." : "Start free. Pay when it's working.",
      sub: ar
        ? `جرّب أي باقة مدفوعة ${trialDays} يوماً مجاناً، دون بطاقة دفع.`
        : `Try any paid plan free for ${trialDays} days. No card needed.`,
      studioCta: { label: ar ? "أصمّم هويات لعملائي" : "I design brands for clients", href: signup("studio") },
      companyCta: { label: ar ? "أدير براند شركتي" : "I run my company's brand", href: signup("company") },
      note: ar
        ? `جرّب ${trialDays} يوماً مجاناً، دون بطاقة دفع.`
        : `Try it free for ${trialDays} days. No card needed.`,
    },
  };
}

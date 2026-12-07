/*
 * Pricing v5.2, as data.
 *
 * Every figure on the site comes from the backend's /billing/plans/ (prices,
 * brand and seat limits, AI allowances, add-ons, trial, launch terms),
 * merged with content/pricing/features.json for what the backend doesn't
 * model (storage, guideline looks, viewers). `mergePlans` builds the one
 * `Plans` object; copy never types a figure: it writes a token, and this
 * file fills it in.
 *
 *   {plans.studio.limits.activeBrands}   a number: 10, 1,000, or ∞ for null
 *   {$addOns.extraMember.monthly}        a price: "$8" or «8 دولارات»
 *   {trialDays}, {launch.percent}        any number at that path
 *   {days:trialDays}, {months:launch.months}
 *                                        a count with its noun: "14 days",
 *                                        «14 يوماً», «3 أشهر», «يومين»
 *
 * Pure functions with relative imports only, so `node --test` runs them as
 * they are (tests/pricing.test.ts) and the page renders exactly what the
 * tests saw.
 */

export type Locale = "ar" | "en";
export type Tab = "freelancers" | "studios" | "companies";
export type Billing = "monthly" | "yearly";
export type CardId =
  | "free"
  | "freelancer"
  | "studio"
  | "biggerTeam"
  | "companyFree"
  | "company"
  | "enterprise";
// Sold today (pricing v5.2 add-ons). Packs and a Company extra brand aren't sold.
export type AddOnId = "extraMember" | "moreBrands" | "extraEditor";

type Limits = Record<string, number | null>;
type PaidPlan = { monthly: number; perBrand?: boolean; limits: Limits; badge: boolean };
export type Plans = {
  version: string;
  currency: "USD";
  yearlyMonths: number;
  /** What yearly saves, in months: 12 − yearlyMonths ("two months free"). */
  yearlyFreeMonths: number;
  trialDays: number;
  /** Whether checkout sells yearly plans; without it the site shows monthly only (security review H1). */
  yearlyOnSale: boolean;
  launch: { percent: number; months: number; monthlyOnly: boolean };
  /** The launch price per plan, in dollars, as checkout charges it; only the plans it's set for, null when no offer runs (M1, M2). */
  launchMonthly: Partial<Record<"freelancer" | "studio" | "company", number>> | null;
  plans: {
    free: PaidPlan;
    freelancer: PaidPlan;
    studio: PaidPlan;
    companyFree: PaidPlan;
    company: PaidPlan;
    enterprise: { comingSoon: true };
  };
  /** `tabs`: where the add-on is offered; empty while checkout doesn't sell it. */
  addOns: Record<AddOnId, { monthly?: number; once?: number; tabs: Tab[]; [k: string]: unknown }>;
  packValidMonths: number;
  trialLimits: Record<string, Record<string, number>>;
  layout: Record<Tab, CardId[]>;
  highlighted: number;
};

type CardCopy = { name: string; line: string; pickIf?: string; button: string; bullets: string[] };
export type PricingCopy = {
  price: {
    free: string;
    month: string;
    year: string;
    perBrand: string;
    line: string;
    linePerBrand: string;
    addOns: string;
    launch: string;
  };
  cards: Record<CardId, CardCopy>;
  underPaid: string[];
  addOns: { monthly: string; once: string; items: Record<AddOnId, { name: string; text: string }>; note: string; none: string; noneNow: string };
  compare: {
    tables: Record<"builders" | "companies", { title: string; groups: { title: string; rows: string[][] }[] }>;
  };
  [section: string]: unknown;
};

export const TABS: Tab[] = ["freelancers", "studios", "companies"];

/** `?for=` → tab. Anything unknown falls back to the first tab. */
export function tabFor(value: string | string[] | undefined | null): Tab {
  const v = Array.isArray(value) ? value[0] : value;
  return TABS.includes(v as Tab) ? (v as Tab) : "freelancers";
}

// ── Numbers ───────────────────────────────────────────────────────────────

/** 1000 → "1,000"; 8.4 → "8.40"; null → "∞". Western digits in both locales (§11). */
export function formatNumber(n: number | null): string {
  if (n === null) return "∞";
  const fixed = Number.isInteger(n) ? String(n) : n.toFixed(2);
  const [int, dec] = fixed.split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return dec ? `${grouped}.${dec}` : grouped;
}

/** Round to cents, so 12 × 0.7 is 8.4 and not 8.399999. */
const cents = (n: number) => Math.round(n * 100) / 100;

/*
 * The Arabic for "N dollars", by the counted-noun rule of the whole part:
 * 3 to 10 take the plural (دولارات), 11 to 99 the accusative singular
 * (دولاراً), round hundreds and thousands the genitive singular (دولار).
 * v5.2 writes «8.40 دولارات» and «20.30 دولاراً», which is this rule.
 */
export function arDollars(n: number): string {
  const whole = Math.floor(n);
  const last2 = whole % 100;
  let noun = "دولار";
  if (whole === 1) return `${formatNumber(n)} دولار`;
  if (whole === 2) return `${formatNumber(n)} دولار`;
  if (last2 >= 3 && last2 <= 10) noun = "دولارات";
  else if (last2 >= 11 && last2 <= 99) noun = "دولاراً";
  else if (last2 === 1 || last2 === 2) noun = "دولار";
  return `${formatNumber(n)} ${noun}`;
}

export function money(n: number, locale: Locale): string {
  return locale === "ar" ? arDollars(n) : `$${formatNumber(n)}`;
}

export const yearly = (plans: Plans, monthly: number) => cents(monthly * plans.yearlyMonths);
/** The launch price checkout charges for a plan, or undefined where it sells none. */
export const launchPrice = (plans: Plans, kind: "freelancer" | "studio" | "company") => plans.launchMonthly?.[kind];

// ── From the backend ──────────────────────────────────────────────────────

type Cap = number | null;
/** The parts of GET /billing/plans/ the site reads (amounts in cents). */
export type BackendPlans = {
  free: { brands: number; editors: number; editorsByType?: Record<string, number> };
  trialDays: number;
  launchTerms: { percentOff: number; months: number };
  launchOffer?: { monthly?: Partial<Record<"freelancer" | "studio" | "company", number>> } | null;
  ai: Record<"free" | "freelancer" | "studio" | "company_free" | "company", Record<string, Cap>>;
  types: Record<
    "freelancer" | "studio" | "company",
    {
      scope: "account" | "brand";
      monthly: number;
      yearly: number;
      yearlyOnSale?: boolean;
      limits: { brands: Cap; editors: Cap };
      addons: Record<string, { monthly: number; adds: number; onSale: boolean }>;
    }
  >;
};

/** What the backend doesn't model (content/pricing/features.json). */
export type PlanFeatures = {
  version: string;
  currency: "USD";
  launch: { monthlyOnly: boolean };
  plans: Record<"free" | "freelancer" | "studio" | "companyFree" | "company", { limits: Limits; badge: boolean }> & {
    enterprise: { comingSoon: true };
  };
  addOns: { moreBrands: { storageGB: number } };
  packValidMonths: number;
  trialLimits: Plans["trialLimits"];
  layout: Plans["layout"];
  highlighted: number;
};

const dollars = (cents: number) => cents / 100;
// A seat is the owner plus the editors the plan allows.
const seats = (editors: Cap) => (editors === null ? null : editors + 1);
const cap = (table: Record<string, Cap>, tool: string): Cap => (tool in table ? table[tool] : 0);

const builderAi = (t: Record<string, Cap>) => ({
  newProjects: cap(t, "analysis_first"),
  analysisReruns: cap(t, "analysis_rerun"),
  sectionCopy: cap(t, "section_copy"),
  strategyMessages: cap(t, "expert"),
  mockups: cap(t, "mockup"),
});
const companyAi = (t: Record<string, Cap>) => ({
  alignmentReruns: cap(t, "analysis_rerun"),
  quickToneChecks: cap(t, "quick_check"),
  askTheBrand: cap(t, "ask"),
  deepChecks: cap(t, "writing"),
  strategyMessages: cap(t, "expert"),
  mockups: cap(t, "mockup"),
});

/**
 * The one `Plans` the site renders: the backend's figures with the
 * features file's extras. An add-on is offered on the tab of the plan that
 * sells it (Studio's on Studios, Company's on Companies), and only while
 * checkout has it on sale (review INT-2).
 */
export function mergePlans(b: BackendPlans, f: PlanFeatures): Plans {
  const { freelancer, studio, company } = b.types;
  const yearlyMonths = studio.yearly / studio.monthly;
  for (const t of [freelancer, company]) {
    if (t.yearly / t.monthly !== yearlyMonths) throw new Error("/billing/plans/: yearly isn't the same months for every plan");
  }
  const paid = (t: typeof studio) => ({ monthly: dollars(t.monthly), perBrand: t.scope === "brand" || undefined });
  const addOn = (sold: { monthly: number; adds: number; onSale: boolean } | undefined, tab: Tab, extra = {}) => {
    if (!sold) throw new Error(`/billing/plans/ has no add-on for ${tab}`);
    return { monthly: dollars(sold.monthly), tabs: sold.onSale ? [tab] : [], ...extra };
  };
  return {
    version: f.version,
    currency: f.currency,
    yearlyMonths,
    yearlyFreeMonths: 12 - yearlyMonths,
    trialDays: b.trialDays,
    yearlyOnSale: [freelancer, studio, company].every((t) => t.yearlyOnSale === true),
    launchMonthly: b.launchOffer
      ? Object.fromEntries(
          Object.entries(b.launchOffer.monthly ?? {})
            .filter(([, cents]) => typeof cents === "number" && cents > 0)
            .map(([kind, cents]) => [kind, dollars(cents as number)]),
        )
      : null,
    launch: { percent: b.launchTerms.percentOff, months: b.launchTerms.months, monthlyOnly: f.launch.monthlyOnly },
    plans: {
      free: {
        monthly: 0,
        badge: f.plans.free.badge,
        limits: { activeBrands: b.free.brands, seats: seats(b.free.editors), ...builderAi(b.ai.free), ...f.plans.free.limits },
      },
      freelancer: {
        ...paid(freelancer),
        badge: f.plans.freelancer.badge,
        limits: { activeBrands: freelancer.limits.brands, seats: seats(freelancer.limits.editors), ...builderAi(b.ai.freelancer), ...f.plans.freelancer.limits },
      },
      studio: {
        ...paid(studio),
        badge: f.plans.studio.badge,
        limits: { activeBrands: studio.limits.brands, seats: seats(studio.limits.editors), ...builderAi(b.ai.studio), ...f.plans.studio.limits },
      },
      companyFree: {
        monthly: 0,
        badge: f.plans.companyFree.badge,
        limits: {
          brands: b.free.brands,
          editors: b.free.editorsByType?.company ?? b.free.editors,
          ...companyAi(b.ai.company_free),
          ...f.plans.companyFree.limits,
        },
      },
      company: {
        ...paid(company),
        badge: f.plans.company.badge,
        limits: { brands: company.limits.brands, editors: company.limits.editors, ...companyAi(b.ai.company), ...f.plans.company.limits },
      },
      enterprise: f.plans.enterprise,
    },
    addOns: {
      extraMember: addOn(studio.addons.seats, "studios"),
      moreBrands: addOn(studio.addons.brands, "studios", { brands: studio.addons.brands?.adds, storageGB: f.addOns.moreBrands.storageGB }),
      extraEditor: addOn(company.addons.editors, "companies"),
    },
    packValidMonths: f.packValidMonths,
    trialLimits: f.trialLimits,
    layout: f.layout,
    highlighted: f.highlighted,
  };
}

// ── Tokens ────────────────────────────────────────────────────────────────

function at(root: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((node, key) => {
    if (node && typeof node === "object" && key in (node as object)) return (node as Record<string, unknown>)[key];
    throw new Error(`the plans have no "${path}"`);
  }, root);
}

type Unit = "days" | "months";
const NOUNS: Record<Unit, { en: [string, string]; ar: { one: string; two: string; few: string; many: string; hundred: string } }> = {
  days: { en: ["day", "days"], ar: { one: "يوماً واحداً", two: "يومين", few: "أيام", many: "يوماً", hundred: "يوم" } },
  months: { en: ["month", "months"], ar: { one: "شهراً واحداً", two: "شهرين", few: "أشهر", many: "شهراً", hundred: "شهر" } },
};

/**
 * A count with its noun. Arabic picks the noun by the number: 1 and 2 are
 * the noun alone (يوماً واحداً, يومين), 3–10 the plural (3 أيام), 11–99 the
 * singular accusative (14 يوماً), and a round hundred the singular (100 يوم).
 * The forms are the accusative/genitive ones the copy uses ("try for", "after",
 * "the first"), so a sentence reads right whatever the backend's number is.
 */
export function count(n: number, unit: Unit, locale: Locale): string {
  if (locale === "en") return `${formatNumber(n)} ${NOUNS[unit].en[n === 1 ? 0 : 1]}`;
  const ar = NOUNS[unit].ar;
  if (n === 1) return ar.one;
  if (n === 2) return ar.two;
  const r = n % 100;
  const noun = r >= 3 && r <= 10 ? ar.few : r >= 11 ? ar.many : ar.hundred;
  return `${formatNumber(n)} ${noun}`;
}

/**
 * Fill `{path}`, `{$path}` and `{days:path}` / `{months:path}` tokens from the
 * plans; `extra` fills named slots.
 */
export function fill(
  template: string,
  plans: Plans,
  locale: Locale,
  extra: Record<string, string> = {},
  keep: readonly string[] = [],
): string {
  return template.replace(/\{(\$|days:|months:)?([A-Za-z][\w.]*)\}/g, (token: string, kind: string | undefined, path: string) => {
    if ((!kind || kind === "$") && path in extra) return extra[path];
    // A slot filled later, per card or row (`{price}`), stays as written.
    if (!kind && keep.includes(path)) return token;
    const value = at(plans, path);
    if (value !== null && typeof value !== "number") throw new Error(`"${path}" is not a number`);
    if (kind === "$") return money(value as number, locale);
    if (kind) {
      if (typeof value !== "number") throw new Error(`"${path}" can't be counted`);
      return count(value, kind === "days:" ? "days" : "months", locale);
    }
    return formatNumber(value as number | null);
  });
}

// ── Cards ─────────────────────────────────────────────────────────────────

export type Card = {
  id: CardId;
  name: string;
  line: string;
  pickIf?: string;
  /** The big figure, e.g. "$12" / «12 دولاراً», or the free label. Empty for Enterprise. */
  amount: string;
  /** What the figure is per, e.g. "a month per brand". */
  unit: string;
  /** v5.2's Price row: both periods in one line. Paid plans only. */
  priceLine?: string;
  /** The launch price, monthly only. */
  launchLine?: string;
  bullets: string[];
  button: { label: string; href: string };
  highlighted: boolean;
  comingSoon: boolean;
  paid: boolean;
};

const PLAN_OF: Partial<Record<CardId, keyof Plans["plans"]>> = {
  free: "free",
  freelancer: "freelancer",
  studio: "studio",
  biggerTeam: "studio",
  companyFree: "companyFree",
  company: "company",
};

function hrefFor(id: CardId): string {
  if (id === "enterprise") return "/contact?topic=sales";
  if (id === "companyFree" || id === "company") return "/start?type=company";
  // The app has a freelancer account type (one person, no team); sending
  // freelancers as studio made them sign up as the wrong type.
  if (id === "freelancer") return "/start?type=freelancer";
  return "/start?type=studio";
}

export function buildCard(plans: Plans, copy: PricingCopy, locale: Locale, id: CardId, billing: Billing, highlighted = false): Card {
  const c = copy.cards[id];
  const t = (s: string, extra?: Record<string, string>) => fill(s, plans, locale, extra);
  const base = {
    id,
    name: c.name,
    line: c.line,
    pickIf: c.pickIf,
    bullets: c.bullets.map((b) => t(b)),
    button: { label: t(c.button), href: hrefFor(id) },
    highlighted,
  };

  if (id === "enterprise") {
    return { ...base, amount: "", unit: "", comingSoon: true, paid: false };
  }

  const plan = plans.plans[PLAN_OF[id]!] as PaidPlan;
  if (plan.monthly === 0) {
    return { ...base, amount: copy.price.free, unit: "", comingSoon: false, paid: false };
  }

  const perBrand = Boolean(plan.perBrand);
  const year = yearly(plans, plan.monthly);
  const amount = money(billing === "monthly" ? plan.monthly : year, locale);
  let unit = billing === "monthly" ? copy.price.month : copy.price.year;
  if (perBrand) unit = `${unit} ${copy.price.perBrand}`;
  if (id === "biggerTeam") unit = `${unit} ${copy.price.addOns}`;

  // Yearly only where checkout sells it (security review H1).
  const priceLine =
    id === "biggerTeam" || !plans.yearlyOnSale
      ? undefined
      : t(perBrand ? copy.price.linePerBrand : copy.price.line, {
          monthly: money(plan.monthly, locale),
          yearly: money(year, locale),
          yearlyNumber: formatNumber(year),
        });

  const launchAt = id === "freelancer" || id === "studio" || id === "company" ? launchPrice(plans, id) : undefined;
  const launchLine =
    billing === "monthly" && launchAt !== undefined
      ? t(copy.price.launch, { price: money(launchAt, locale) })
      : undefined;

  return { ...base, amount, unit, priceLine, launchLine, comingSoon: false, paid: true };
}

/** The three cards of one tab, the middle one highlighted (v5.2 §1). */
export function cardsFor(plans: Plans, copy: PricingCopy, locale: Locale, tab: Tab, billing: Billing): Card[] {
  return plans.layout[tab]
    .map((id, i) => ({ id, highlighted: i === plans.highlighted }))
    // "Bigger team" is Studio plus its add-ons: shown only while checkout sells them (security review H2).
    .filter(({ id }) => id !== "biggerTeam" || (plans.addOns.extraMember.tabs.length > 0 && plans.addOns.moreBrands.tabs.length > 0))
    .map(({ id, highlighted }) => buildCard(plans, copy, locale, id, billing, highlighted));
}

/** The three lines under every paid card (v5.2 §4). */
export const underPaid = (plans: Plans, copy: PricingCopy, locale: Locale) =>
  copy.underPaid.map((line) => fill(line, plans, locale));

// ── Add-ons ("When you need more", filtered by tab) ───────────────────────

export type AddOnRow = { id: AddOnId; name: string; price: string; text: string };

export function addOnsFor(plans: Plans, copy: PricingCopy, locale: Locale, tab: Tab): AddOnRow[] {
  return (Object.keys(plans.addOns) as AddOnId[])
    .filter((id) => plans.addOns[id].tabs.includes(tab))
    .map((id) => {
      const a = plans.addOns[id];
      const price =
        a.monthly !== undefined
          ? fill(copy.addOns.monthly, plans, locale, { price: money(a.monthly, locale) })
          : fill(copy.addOns.once, plans, locale, { price: money(a.once!, locale) });
      const item = copy.addOns.items[id];
      return { id, name: fill(item.name, plans, locale), price, text: fill(item.text, plans, locale) };
    });
}

// ── Comparison tables ─────────────────────────────────────────────────────

export type Cell = { kind: "check" | "blank" | "soon" | "text"; text: string };
export type CompareTable = {
  id: "builders" | "companies";
  title: string;
  columns: CardId[];
  groups: { title: string; rows: { label: string; cells: Cell[] }[] }[];
};

const ONLY_TOKEN = /^\{\$?[A-Za-z][\w.]*\}$/;

export function cell(raw: string, plans: Plans, locale: Locale): Cell {
  if (raw === "✓") return { kind: "check", text: "✓" };
  if (raw === "") return { kind: "blank", text: "" };
  if (raw === "soon") return { kind: "soon", text: "" };
  // A cell that is just one limit, and that limit is 0, is "not included".
  if (ONLY_TOKEN.test(raw) && !raw.startsWith("{$")) {
    const value = at(plans, raw.slice(1, -1));
    if (value === 0) return { kind: "blank", text: "" };
  }
  return { kind: "text", text: fill(raw, plans, locale) };
}

export function compareTable(plans: Plans, copy: PricingCopy, locale: Locale, id: "builders" | "companies"): CompareTable {
  const src = copy.compare.tables[id];
  return {
    id,
    title: src.title,
    columns: id === "builders" ? ["free", "freelancer", "studio"] : ["companyFree", "company"],
    groups: src.groups.map((g) => ({
      title: g.title,
      rows: g.rows.map(([label, ...cells]) => ({ label, cells: cells.map((c) => cell(c, plans, locale)) })),
    })),
  };
}

/** Freelancers and Studios compare the builders' plans; Companies its own. */
export const tableFor = (tab: Tab) => (tab === "companies" ? "companies" : "builders");

// ── Derived tables: launch prices ─────────────────────────────────────────

export function launchRows(plans: Plans, copy: PricingCopy, locale: Locale) {
  return (["freelancer", "studio", "company"] as const).flatMap((id) => {
    const p = plans.plans[id];
    const at = launchPrice(plans, id);
    if (at === undefined) return [];
    return [{ id, name: copy.cards[id].name, perBrand: Boolean(p.perBrand), usual: money(p.monthly, locale), launch: money(at, locale) }];
  });
}

/**
 * Fill every string in a copy tree (a page's JSON) from the plans. `keep`
 * names slots a component fills later (`{price}`), left as written.
 */
export function fillDeep<T>(node: T, plans: Plans, locale: Locale, keep: readonly string[] = []): T {
  if (typeof node === "string") return fill(node, plans, locale, {}, keep) as T;
  if (Array.isArray(node)) return node.map((n) => fillDeep(n, plans, locale, keep)) as T;
  if (node && typeof node === "object")
    return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, fillDeep(v, plans, locale, keep)])) as T;
  return node;
}

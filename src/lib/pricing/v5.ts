/*
 * Pricing v5.2, as data.
 *
 * Every figure on /pricing and on the homepage's pricing section comes from
 * content/pricing/plans.json. Copy (content/{ar,en}/pricing.json) never
 * types a figure: it writes a token, and this file fills it in.
 *
 *   {plans.studio.limits.activeBrands}   a number: 10, 1,000, or ∞ for null
 *   {$addOns.extraMember.monthly}        a price: "$8" or «8 دولارات»
 *   {trialDays}, {launch.percent}        any number at that path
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
  trialDays: number;
  launch: { percent: number; months: number; monthlyOnly: boolean };
  reward: { percent: number; examples: number[] };
  plans: {
    free: PaidPlan;
    freelancer: PaidPlan;
    studio: PaidPlan;
    companyFree: PaidPlan;
    company: PaidPlan;
    enterprise: { comingSoon: true };
  };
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
  addOns: { monthly: string; once: string; items: Record<AddOnId, { name: string; text: string }>; note: string };
  compare: {
    tables: Record<"builders" | "companies", { title: string; groups: { title: string; rows: string[][] }[] }>;
  };
  reward: { columns: string[]; covers: { freelancer: string; studio: string } };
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
export const launchPrice = (plans: Plans, monthly: number) => cents(monthly * (1 - plans.launch.percent / 100));

// ── Tokens ────────────────────────────────────────────────────────────────

function at(root: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((node, key) => {
    if (node && typeof node === "object" && key in (node as object)) return (node as Record<string, unknown>)[key];
    throw new Error(`plans.json has no "${path}"`);
  }, root);
}

/** Fill `{path}` and `{$path}` tokens from plans.json; `extra` fills named slots. */
export function fill(template: string, plans: Plans, locale: Locale, extra: Record<string, string> = {}): string {
  return template.replace(/\{(\$?)([A-Za-z][\w.]*)\}/g, (_, isMoney: string, path: string) => {
    if (path in extra) return extra[path];
    const value = at(plans, path);
    if (value !== null && typeof value !== "number") throw new Error(`"${path}" is not a number`);
    return isMoney ? money(value as number, locale) : formatNumber(value as number | null);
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

  const priceLine =
    id === "biggerTeam"
      ? undefined
      : t(perBrand ? copy.price.linePerBrand : copy.price.line, {
          monthly: money(plan.monthly, locale),
          yearly: money(year, locale),
          yearlyNumber: formatNumber(year),
        });

  const launchLine =
    billing === "monthly" && id !== "biggerTeam"
      ? t(copy.price.launch, { price: money(launchPrice(plans, plan.monthly), locale) })
      : undefined;

  return { ...base, amount, unit, priceLine, launchLine, comingSoon: false, paid: true };
}

/** The three cards of one tab, the middle one highlighted (v5.2 §1). */
export function cardsFor(plans: Plans, copy: PricingCopy, locale: Locale, tab: Tab, billing: Billing): Card[] {
  return plans.layout[tab].map((id, i) => buildCard(plans, copy, locale, id, billing, i === plans.highlighted));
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

// ── Derived tables: launch prices and the partner reward ──────────────────

export function launchRows(plans: Plans, copy: PricingCopy, locale: Locale) {
  return (["freelancer", "studio", "company"] as const).map((id) => {
    const p = plans.plans[id];
    return {
      id,
      name: copy.cards[id].name,
      perBrand: Boolean(p.perBrand),
      usual: money(p.monthly, locale),
      launch: money(launchPrice(plans, p.monthly), locale),
    };
  });
}

/**
 * What a studio earns a month, for N clients on Company: the reward percent
 * of a year of Company, spread over twelve months. "Covers" names the
 * dearest plan that credit pays for in full.
 */
export function rewardRows(plans: Plans, copy: PricingCopy, locale: Locale) {
  const company = plans.plans.company.monthly;
  return plans.reward.examples.map((clients) => {
    const credit = cents((clients * company * 12 * plans.reward.percent) / 100 / 12);
    const covers =
      credit >= plans.plans.studio.monthly
        ? copy.reward.covers.studio
        : credit >= plans.plans.freelancer.monthly
          ? copy.reward.covers.freelancer
          : "";
    return { clients, credit: money(credit, locale), covers };
  });
}

/** Fill every string in a copy tree (a page's JSON) from plans.json. */
export function fillDeep<T>(node: T, plans: Plans, locale: Locale): T {
  if (typeof node === "string") return fill(node, plans, locale) as T;
  if (Array.isArray(node)) return node.map((n) => fillDeep(n, plans, locale)) as T;
  if (node && typeof node === "object")
    return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, fillDeep(v, plans, locale)])) as T;
  return node;
}

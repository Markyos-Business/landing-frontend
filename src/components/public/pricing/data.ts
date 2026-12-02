import plansJson from "@/content/pricing/plans.json";
import arCopy from "@/content/ar/pricing.json";
import enCopy from "@/content/en/pricing.json";
import {
  TABS,
  addOnsFor,
  cardsFor,
  compareTable,
  fill,
  launchRows,
  underPaid,
  type AddOnRow,
  type Billing,
  type Card,
  type CompareTable,
  type Locale,
  type Plans,
  type PricingCopy,
  type Tab,
} from "@/lib/pricing/v5";

/*
 * The pricing page's data, worked out on the server.
 *
 * Every figure here is computed by src/lib/pricing/v5.ts from plans.json,
 * the same functions tests/pricing.test.ts runs, and handed to the client
 * islands as finished strings: the tabs and the billing toggle only choose
 * between versions that already exist, they never compute a price.
 */

export const plans = plansJson as unknown as Plans;
const COPY: Record<Locale, PricingCopy> = {
  ar: arCopy as unknown as PricingCopy,
  en: enCopy as unknown as PricingCopy,
};

export function pricingCopy(locale: Locale) {
  return COPY[locale];
}

/** Fill a copy string's tokens from plans.json. */
export function t(locale: Locale, s: string, extra?: Record<string, string>) {
  return fill(s, plans, locale, extra);
}

export type PlansView = {
  cards: Record<Tab, Record<Billing, Card[]>>;
  addOns: Record<Tab, AddOnRow[]>;
  tables: Record<"builders" | "companies", CompareTable>;
  underPaid: string[];
};

/**
 * `launch`: whether checkout sells the launch offer now (the backend's word,
 * `launchOfferOn`). Without it the cards carry no launch price and the lines
 * under them no launch line.
 */
export function plansView(locale: Locale, launch = true): PlansView {
  const base = COPY[locale];
  const copy = launch ? base : { ...base, underPaid: base.underPaid.filter((line) => !line.includes("{launch.")) };
  const each = <T,>(f: (tab: Tab) => T) => Object.fromEntries(TABS.map((tab) => [tab, f(tab)])) as Record<Tab, T>;
  const cards = (tab: Tab, billing: "monthly" | "yearly") =>
    cardsFor(plans, copy, locale, tab, billing).map((card) => (launch ? card : { ...card, launchLine: undefined }));
  return {
    cards: each((tab) => ({
      monthly: cards(tab, "monthly"),
      yearly: cards(tab, "yearly"),
    })),
    addOns: each((tab) => addOnsFor(plans, copy, locale, tab)),
    tables: {
      builders: compareTable(plans, copy, locale, "builders"),
      companies: compareTable(plans, copy, locale, "companies"),
    },
    underPaid: underPaid(plans, copy, locale),
  };
}

export const launchTable = (locale: Locale) => launchRows(plans, COPY[locale], locale);

/** The homepage's three cards (§2.10): Freelancer, Studio, Company, monthly. */
export function teaserCards(locale: Locale): Card[] {
  const copy = COPY[locale];
  const pick = (tab: Tab, id: string) => cardsFor(plans, copy, locale, tab, "monthly").find((c) => c.id === id)!;
  return [pick("freelancers", "freelancer"), pick("studios", "studio"), pick("companies", "company")];
}

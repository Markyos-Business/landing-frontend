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
import { livePlans } from "@/lib/pricing/live";

/*
 * The pricing page's data, worked out on the server.
 *
 * Every figure here is computed by src/lib/pricing/v5.ts from the live plans
 * (the backend's /billing/plans/ with features.json, src/lib/pricing/live.ts),
 * the same functions tests/pricing.test.ts runs, and handed to the client
 * islands as finished strings: the tabs and the billing toggle only choose
 * between versions that already exist, they never compute a price.
 */

export const plans = (): Promise<Plans> => livePlans();
const COPY: Record<Locale, PricingCopy> = {
  ar: arCopy as unknown as PricingCopy,
  en: enCopy as unknown as PricingCopy,
};

/** Slots in pricing.json that a card or row fills, not the plans. */
export const PRICING_SLOTS = ["price", "monthly", "yearly", "yearlyNumber"] as const;

export function pricingCopy(locale: Locale) {
  return COPY[locale];
}

/** Fill a copy string's tokens from the live plans. */
export async function t(locale: Locale, s: string, extra?: Record<string, string>) {
  return fill(s, await plans(), locale, extra);
}

export type PlansView = {
  /** False hides the billing toggle: checkout sells monthly only. */
  yearly: boolean;
  cards: Record<Tab, Record<Billing, Card[]>>;
  addOns: Record<Tab, AddOnRow[]>;
  tables: Record<"builders" | "companies", CompareTable>;
  underPaid: string[];
};

/**
 * `launch`: whether checkout sells the launch offer now (the backend's
 * `launchOffer`, via `live.launchMonthly`). Without it the cards carry no launch price and the lines
 * under them no launch line.
 */
export async function plansView(locale: Locale, launch = true): Promise<PlansView> {
  const p = await plans();
  const base = COPY[locale];
  // Lines under the cards about an offer or a period checkout doesn't sell now are left out.
  const yearlyLine = /yearly|السنوي|سنوي/i;
  const fullLaunch = (["freelancer", "studio", "company"] as const).every((k) => p.launchMonthly?.[k] !== undefined);
  const copy = {
    ...base,
    // The general launch line only when every paid plan is in the offer; a partial offer shows on its cards.
    underPaid: base.underPaid.filter(
      (line) => ((launch && fullLaunch) || !line.includes("{launch.")) && (p.yearlyOnSale || !yearlyLine.test(line)),
    ),
  };
  const each = <T,>(f: (tab: Tab) => T) => Object.fromEntries(TABS.map((tab) => [tab, f(tab)])) as Record<Tab, T>;
  const cards = (tab: Tab, billing: "monthly" | "yearly") =>
    cardsFor(p, copy, locale, tab, billing).map((card) => (launch ? card : { ...card, launchLine: undefined }));
  return {
    yearly: p.yearlyOnSale,
    cards: each((tab) => ({
      monthly: cards(tab, "monthly"),
      yearly: p.yearlyOnSale ? cards(tab, "yearly") : cards(tab, "monthly"),
    })),
    addOns: each((tab) => addOnsFor(p, copy, locale, tab)),
    tables: {
      builders: compareTable(p, copy, locale, "builders"),
      companies: compareTable(p, copy, locale, "companies"),
    },
    underPaid: underPaid(p, copy, locale),
  };
}

export const launchTable = async (locale: Locale) => launchRows(await plans(), COPY[locale], locale);

/** The homepage's three cards (§2.10): Freelancer, Studio, Company, monthly. */
export async function teaserCards(locale: Locale): Promise<Card[]> {
  const copy = COPY[locale];
  const p = await plans();
  const pick = (tab: Tab, id: string) => cardsFor(p, copy, locale, tab, "monthly").find((c) => c.id === id)!;
  return [pick("freelancers", "freelancer"), pick("studios", "studio"), pick("companies", "company")];
}

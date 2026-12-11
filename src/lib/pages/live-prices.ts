import type { BillingPlans } from "@/content/current-pricing";
import { moneyInProse } from "@/content/current-pricing";
import type { Locale } from "@/lib/i18n/locales";

/*
 * Prices in registry page copy, filled from the backend at render.
 *
 * Copy v6 wrote figures straight into the audience pages ("USD 29 a month"),
 * which drift the day a price changes. Every figure the site shows comes from
 * /billing/plans/ (review CODE-1), so the copy carries a token and this fills
 * it:
 *
 *   {price:studio} {price:freelancer} {price:company}   monthly plan prices
 *   {price:studio-seat} {price:company-editor}          monthly add-on prices
 *
 * Nothing is ever guessed. A token that can't be filled (the backend was
 * unreachable, or an add-on isn't on sale) throws: during `next build` that
 * fails the build, so Vercel keeps the last good deployment, and on a
 * revalidation Next keeps serving the last good page.
 */

const TOKEN = /\{price:([a-z-]+)\}/g;

function cents(plans: BillingPlans, name: string): number | undefined {
  const t = plans.types;
  switch (name) {
    case "studio":
    case "freelancer":
    case "company":
      return t[name]?.monthly;
    case "studio-seat":
      return t.studio?.addons?.seats?.onSale === false ? undefined : t.studio?.addons?.seats?.monthly;
    case "company-editor":
      return t.company?.addons?.editors?.onSale === false ? undefined : t.company?.addons?.editors?.monthly;
    default:
      return undefined;
  }
}

/** True when any string in `value` carries a price token. */
export function hasPriceTokens(value: unknown): boolean {
  return JSON.stringify(value).includes("{price:");
}

/** `value` with every price token replaced; throws when one can't be filled. */
export function fillPrices<T>(value: T, plans: BillingPlans | null, locale: Locale): T {
  const fill = (text: string) =>
    text.replace(TOKEN, (_, name: string) => {
      const amount = plans ? cents(plans, name) : undefined;
      if (amount === undefined || !plans) throw new Error(`Price {price:${name}} unavailable from /billing/plans/`);
      return moneyInProse(amount, plans.currency, locale);
    });
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return v.includes("{price:") ? fill(v) : v;
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(value) as T;
}

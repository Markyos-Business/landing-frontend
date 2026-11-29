import arHome from "@/content/ar/home.json";
import enHome from "@/content/en/home.json";
import type { Locale } from "@/lib/i18n/locales";
import { fill } from "@/lib/pricing/v5";
import { plans } from "@/components/public/pricing/data";

/*
 * The v5 homepage's copy (content/{ar,en}/home.json), with every {token}
 * filled from content/pricing/plans.json: the trial length, the reward
 * percent and the limits on the pricing cards are figures, so they come
 * from the same file the pricing page and its tests read.
 */

export type HomeCopy = typeof enHome;

function deepFill<T>(node: T, locale: Locale): T {
  if (typeof node === "string") return fill(node, plans, locale) as T;
  if (Array.isArray(node)) return node.map((n) => deepFill(n, locale)) as T;
  if (node && typeof node === "object")
    return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, deepFill(v, locale)])) as T;
  return node;
}

const FILLED: Record<Locale, HomeCopy> = {
  ar: deepFill(arHome as HomeCopy, "ar"),
  en: deepFill(enHome, "en"),
};

export const homeCopy = (locale: Locale) => FILLED[locale];

/**
 * The demo brand's public hub. [CONFIRM] in the deck (Nakhla, open without
 * signing in): null until there is one, and the hero hides its link.
 */
export const SAMPLE_HUB_URL: string | null = null;

import arHome from "@/content/ar/home.json";
import enHome from "@/content/en/home.json";
import type { Locale } from "@/lib/i18n/locales";
import { fillDeep } from "@/lib/pricing/v5";
import { plans } from "@/components/public/pricing/data";

/*
 * The v5 homepage's copy (content/{ar,en}/home.json), with every {token}
 * filled from content/pricing/plans.json: the trial length, the reward
 * percent and the limits on the pricing cards are figures, so they come
 * from the same file the pricing page and its tests read.
 */

export type HomeCopy = typeof enHome;

const FILLED: Record<Locale, HomeCopy> = {
  ar: fillDeep(arHome as HomeCopy, plans, "ar"),
  en: fillDeep(enHome, plans, "en"),
};

export const homeCopy = (locale: Locale) => FILLED[locale];

/**
 * The demo brand's public hub. [CONFIRM] in the deck (Nakhla, open without
 * signing in): null until there is one, and the hero hides its link.
 */
export const SAMPLE_HUB_URL: string | null = null;

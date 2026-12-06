import arHome from "@/content/ar/home.json";
import enHome from "@/content/en/home.json";
import type { Locale } from "@/lib/i18n/locales";
import { fillDeep } from "@/lib/pricing/v5";
import { livePlans } from "@/lib/pricing/live";

/*
 * The v5 homepage's copy (content/{ar,en}/home.json), with every {token}
 * filled from the live plans (src/lib/pricing/live.ts): the trial length and the limits
 * on the pricing cards are figures, so they come
 * from the same file the pricing page and its tests read.
 */

export type HomeCopy = typeof enHome;

const HOME: Record<Locale, HomeCopy> = { ar: arHome as HomeCopy, en: enHome };

export const homeCopy = async (locale: Locale) => fillDeep(HOME[locale], await livePlans(), locale);

/**
 * The demo brand's public hub. [CONFIRM] in the deck (Nakhla, open without
 * signing in): null until there is one, and the hero hides its link.
 */
export const SAMPLE_HUB_URL: string | null = null;

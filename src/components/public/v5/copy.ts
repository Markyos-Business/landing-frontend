import arSolutions from "@/content/ar/solutions.json";
import enSolutions from "@/content/en/solutions.json";
import type { Locale } from "@/lib/i18n/locales";
import { fillDeep } from "@/lib/pricing/v5";
import { plans } from "@/components/public/pricing/data";

/*
 * The v5 page copy (content/{ar,en}/*.json, generated from the master deck
 * by scripts/copy/), with every {token} filled from plans.json.
 */

export type SolutionsCopy = typeof enSolutions;
export type AudienceKey = "studios" | "freelancers" | "companies";

const SOLUTIONS: Record<Locale, SolutionsCopy> = {
  ar: fillDeep(arSolutions as unknown as SolutionsCopy, plans, "ar"),
  en: fillDeep(enSolutions, plans, "en"),
};

export const solutionsCopy = (locale: Locale) => SOLUTIONS[locale];

/** Labels the deck leaves to the template (section names with no copy of their own). */
export const UI = {
  ar: { questions: "أسئلة", pricing: "الأسعار", features: "المزايا" },
  en: { questions: "Questions", pricing: "Pricing", features: "Features" },
} as const;

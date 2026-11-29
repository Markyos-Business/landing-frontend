import arSolutions from "@/content/ar/solutions.json";
import arPlatform from "@/content/ar/platform.json";
import arCompany from "@/content/ar/company.json";
import enCompany from "@/content/en/company.json";
import enPlatform from "@/content/en/platform.json";
import enSolutions from "@/content/en/solutions.json";
import type { Locale } from "@/lib/i18n/locales";
import { fillDeep, type Plans } from "@/lib/pricing/v5";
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

/*
 * Figures the copy quotes that are worked out rather than stored: the
 * partner reward a month for N clients on Company (the handoff page's
 * "four clients = $15.20"). Same formula as rewardRows on /pricing.
 */
const rewardFor = (clients: number) =>
  Math.round(((clients * plans.plans.company.monthly * 12 * plans.reward.percent) / 100 / 12) * 100) / 100;
const WITH_DERIVED = { ...plans, derived: { reward: { c4: rewardFor(4), c8: rewardFor(8) } } } as unknown as Plans;

export type PlatformCopy = typeof enPlatform;
export type FeatureSlug = keyof PlatformCopy["features"];
export type FeatureCopy = PlatformCopy["features"][FeatureSlug];

const PLATFORM: Record<Locale, PlatformCopy> = {
  ar: fillDeep(arPlatform as unknown as PlatformCopy, WITH_DERIVED, "ar"),
  en: fillDeep(enPlatform, WITH_DERIVED, "en"),
};

export const platformCopy = (locale: Locale) => PLATFORM[locale];
export const FEATURE_SLUGS = Object.keys(enPlatform.features) as FeatureSlug[];

/** Labels the deck leaves to the template (section names with no copy of their own). */
export const UI = {
  ar: { questions: "أسئلة", pricing: "الأسعار", features: "المزايا", how: "كيف يعمل", inside: "ما بداخلها", plans: "في الخطط", email: "بريدك الإلكتروني", promises: "وعود", limits: "الحدود" },
  en: { questions: "Questions", pricing: "Pricing", features: "Features", how: "How it works", inside: "What's inside", plans: "On the plans", email: "Your email", promises: "Promises", limits: "Limits" },
} as const;

export type CompanyCopy = typeof enCompany;
const COMPANY: Record<Locale, CompanyCopy> = {
  ar: fillDeep(arCompany as unknown as CompanyCopy, plans, "ar"),
  en: fillDeep(enCompany, plans, "en"),
};
/** Parts D and E: roadmap, security, about, contact, resources, start, 404, legal, cookies. */
export const companyCopy = (locale: Locale) => COMPANY[locale];

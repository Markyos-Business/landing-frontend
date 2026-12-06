import arSolutions from "@/content/ar/solutions.json";
import arPlatform from "@/content/ar/platform.json";
import arCompany from "@/content/ar/company.json";
import enCompany from "@/content/en/company.json";
import enPlatform from "@/content/en/platform.json";
import enSolutions from "@/content/en/solutions.json";
import type { Locale } from "@/lib/i18n/locales";
import { fillDeep } from "@/lib/pricing/v5";
import { livePlans } from "@/lib/pricing/live";

/*
 * The v5 page copy (content/{ar,en}/*.json, generated from the master deck
 * by scripts/copy/), with every {token} filled from the live plans
 * (src/lib/pricing/live.ts). Async: the figures come from the backend.
 */

export type SolutionsCopy = typeof enSolutions;
export type AudienceKey = "studios" | "freelancers" | "companies";

const SOLUTIONS: Record<Locale, SolutionsCopy> = { ar: arSolutions as unknown as SolutionsCopy, en: enSolutions };

export const solutionsCopy = async (locale: Locale) => fillDeep(SOLUTIONS[locale], await livePlans(), locale);

export type PlatformCopy = typeof enPlatform;
export type FeatureSlug = keyof PlatformCopy["features"];
export type FeatureCopy = PlatformCopy["features"][FeatureSlug];

const PLATFORM: Record<Locale, PlatformCopy> = { ar: arPlatform as unknown as PlatformCopy, en: enPlatform };

export const platformCopy = async (locale: Locale) => fillDeep(PLATFORM[locale], await livePlans(), locale);
export const FEATURE_SLUGS = Object.keys(enPlatform.features) as FeatureSlug[];

/** Labels the deck leaves to the template (section names with no copy of their own). */
export const UI = {
  ar: { questions: "أسئلة", pricing: "الأسعار", features: "المزايا", how: "كيف يعمل", inside: "ما بداخلها", plans: "في الخطط", email: "بريدك الإلكتروني", promises: "وعود", limits: "الحدود" },
  en: { questions: "Questions", pricing: "Pricing", features: "Features", how: "How it works", inside: "What's inside", plans: "On the plans", email: "Your email", promises: "Promises", limits: "Limits" },
} as const;

export type CompanyCopy = typeof enCompany;
const COMPANY: Record<Locale, CompanyCopy> = { ar: arCompany as unknown as CompanyCopy, en: enCompany };
/** Parts D and E: roadmap, security, about, contact, resources, start, 404, legal, cookies. */
export const companyCopy = async (locale: Locale) => fillDeep(COMPANY[locale], await livePlans(), locale);
/** Sections with no figure ({token}) in them: the cookie banner and the 404s, so a plans outage can't break every page. */
export const companyText = (locale: Locale) => ({ cookies: COMPANY[locale].cookies, notFound: COMPANY[locale].notFound });

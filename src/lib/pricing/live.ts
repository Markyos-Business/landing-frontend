import "server-only";
import features from "@/content/pricing/features.json";
import { getPlans } from "@/lib/billing/plans";
import { mergePlans, type BackendPlans, type PlanFeatures, type Plans } from "@/lib/pricing/v5";

/*
 * The plans every page renders: the backend's /billing/plans/ (every price
 * and every limit it enforces) merged with content/pricing/features.json
 * (what it doesn't model). Review CODE-1: the site keeps no copy of a price.
 *
 * Cached with the plans fetch (src/lib/billing/plans.ts), so a page
 * revalidates on the same clock. With no backend there are no figures to
 * show: a build fails (Vercel keeps serving the last good deployment), and
 * a revalidation keeps the last good page.
 */

export async function livePlans(): Promise<Plans> {
  const backend = await getPlans();
  if (!backend) throw new Error("[pricing] /billing/plans/ unreachable: the site shows no figures it can't read from the backend");
  const missing = (["trialDays", "launchTerms", "ai"] as const).filter((k) => backend[k] === undefined);
  if (missing.length) throw new Error(`[pricing] /billing/plans/ has no ${missing.join(", ")}: deploy the backend first`);
  return mergePlans(backend as unknown as BackendPlans, features as unknown as PlanFeatures);
}

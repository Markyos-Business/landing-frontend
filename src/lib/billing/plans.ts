import "server-only";
import { z } from "zod";
import type { BillingPlans } from "@/content/current-pricing";
import { contentApiUrl } from "@/lib/content/connection";

/*
 * The plans the app sells, read from the backend: the one source of every
 * price and limit on this site.
 *
 * `GET {CONTENT_API_URL}/billing/plans/` is public and the backend marks it
 * cacheable for five minutes, so the site revalidates on the same clock.
 * Amounts are cents; `null` limits are no limit.
 */

export const PLANS_TAG = "billing-plans";
const REVALIDATE_SECONDS = 300;

const limits = z.object({
  brands: z.number().int().nonnegative().nullable(),
  editors: z.number().int().nonnegative().nullable(),
});

const addonSchema = z.object({
  monthly: z.number().int().positive(),
  limit: z.string(),
  adds: z.number().int().positive(),
  maxUnits: z.number().int().positive().optional(),
  onSale: z.boolean().optional(),
});

const plan = z.object({
  scope: z.enum(["account", "brand"]).optional(),
  monthly: z.number().int().positive(),
  yearly: z.number().int().positive().optional(),
  yearlyOnSale: z.boolean().optional(),
  limits,
  addons: z.record(z.string(), addonSchema).optional(),
});

const aiLimits = z.record(z.string(), z.number().int().nonnegative().nullable());

const schema = z.object({
  currency: z.string().length(3),
  interval: z.literal("month"),
  perBrand: z.boolean(),
  trialDays: z.number().int().nonnegative().optional(),
  launchOffer: z
    .object({
      percentOff: z.number().positive(),
      months: z.number().int().positive(),
      endsAt: z.string().nullable().optional(),
      plans: z.record(z.string(), z.number().int().positive()).optional(),
    })
    .nullable()
    .optional(),
  launchTerms: z
    .object({
      percentOff: z.number().positive(),
      months: z.number().int().positive(),
    })
    .optional(),
  free: limits.extend({
    publishedSites: z.number().int().nonnegative().optional(),
    editorsByType: z.record(z.string(), z.number().int().nonnegative()).optional(),
  }),
  ai: z
    .object({
      free: aiLimits.optional(),
      freelancer: aiLimits.optional(),
      studio: aiLimits.optional(),
      company_free: aiLimits.optional(),
      company: aiLimits.optional(),
    })
    .optional(),
  types: z.object({ freelancer: plan, studio: plan, company: plan }),
});

const building = () => process.env.NEXT_PHASE === "phase-production-build";

async function read(): Promise<BillingPlans> {
  const response = await fetch(`${contentApiUrl()}/billing/plans/`, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS, tags: [PLANS_TAG] },
    signal: AbortSignal.timeout(building() ? 45000 : 8000),
  });
  if (!response.ok) throw new Error(`${response.status} from /billing/plans/`);
  return schema.parse(await response.json());
}

/** The current plans, or `null` only while building without a backend. */
export async function getPlans(): Promise<BillingPlans | null> {
  try {
    return await read();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`[billing] plans unavailable: ${message.slice(0, 160)}`);
    if (!building()) throw error;
    return null;
  }
}

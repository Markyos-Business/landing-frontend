import "server-only";
import { z } from "zod";
import { contentApiUrl } from "@/lib/content/connection";

/*
 * The plans the app sells, read from the backend: the one source of every
 * price and limit on this site.
 *
 * `GET {CONTENT_API_URL}/billing/plans/` is public and the backend marks it
 * cacheable for five minutes, so the site revalidates on the same clock.
 * Amounts are cents; `null` limits are no limit.
 *
 * ── When the backend can't be reached ─────────────────────────────────────
 *
 * The same rule as the CMS reads (src/lib/content/django.ts):
 *
 *   - On a revalidation, the error is thrown. Next keeps serving the last
 *     successfully generated page and retries on the next request, so a
 *     backend blip never replaces real prices with nothing.
 *   - During `next build` it tries three times, then returns `null`; the
 *     pages' figures come through src/lib/pricing/live.ts, which then fails
 *     the build, so Vercel keeps serving the last good deployment. Nothing is
 *     ever guessed (review CODE-1).
 */

export const PLANS_TAG = "billing-plans";
const REVALIDATE_SECONDS = 300;

const limits = z.object({
  brands: z.number().int().nonnegative().nullable(),
  editors: z.number().int().nonnegative().nullable(),
});
const addon = z.object({ monthly: z.number().int().positive(), adds: z.number().int().positive(), onSale: z.boolean() });
const plan = z.object({
  monthly: z.number().int().positive(),
  limits,
  // Read by the pricing pages (src/lib/pricing/live.ts); optional so an
  // older backend still parses for the launch-offer check.
  scope: z.enum(["account", "brand"]).optional(),
  yearly: z.number().int().positive().optional(),
  yearlyOnSale: z.boolean().optional(),
  addons: z.record(z.string(), addon).optional(),
});
const cap = z.number().int().nonnegative().nullable();

const schema = z.object({
  currency: z.string().length(3),
  interval: z.literal("month"),
  perBrand: z.boolean(),
  free: limits.extend({
    publishedSites: z.number().int().nonnegative().optional(),
    editorsByType: z.record(z.string(), z.number().int().nonnegative()).optional(),
  }),
  types: z.object({ freelancer: plan, studio: plan, company: plan }),
  launchOffer: z
    .object({
      until: z.string(),
      percentOff: z.number().gt(0).lt(100),
      months: z.number(),
      // What checkout charges per plan in the offer, in cents.
      monthly: z.record(z.string(), z.number().int().positive()).optional(),
    })
    .nullable()
    .optional(),
  launchTerms: z.object({ percentOff: z.number().gt(0).lt(100), months: z.number().int().positive() }).optional(),
  trialDays: z.number().int().positive().optional(),
  ai: z.record(z.string(), z.record(z.string(), cap)).optional(),
});
export type BackendPlansResponse = z.infer<typeof schema>;

const building = () => process.env.NEXT_PHASE === "phase-production-build";

async function read(): Promise<BackendPlansResponse> {
  const response = await fetch(`${contentApiUrl()}/billing/plans/`, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS, tags: [PLANS_TAG] },
    signal: AbortSignal.timeout(building() ? 45000 : 8000),
  });
  if (!response.ok) throw new Error(`${response.status} from /billing/plans/`);
  return schema.parse(await response.json());
}

/** The current plans, or `null` only while building without a backend. */
/**
 * Whether checkout sells the launch offer right now. The site shows the offer
 * only then: it is scheduled on the backend (LAUNCH_OFFER_FROM/UNTIL), so a
 * page never advertises a price checkout won't charge. Unknown (no backend)
 * reads as no offer.
 */
export async function launchOfferOn(): Promise<boolean> {
  try {
    return Boolean((await getPlans())?.launchOffer);
  } catch {
    return false;
  }
}

/** A build asks many times at once; one dropped request mustn't fail a deploy. */
async function readWithRetry(): Promise<BackendPlansResponse> {
  const tries = building() ? 3 : 1;
  for (let attempt = 1; ; attempt++) {
    try {
      return await read();
    } catch (error) {
      if (attempt >= tries) throw error;
      await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
    }
  }
}

export async function getPlans(): Promise<BackendPlansResponse | null> {
  try {
    return await readWithRetry();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`[billing] plans unavailable: ${message.slice(0, 160)}`);
    if (!building()) throw error;
    return null;
  }
}

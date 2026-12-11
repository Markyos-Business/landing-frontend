import { Button } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { PlanCopy, PricingTeaserPlans } from "@/content/types";
import type { Locale } from "@/lib/i18n/locales";
import { StoryEyebrow, TextLink } from "./parts";

/*
 * 6. Pricing: three plans as one panel, the studio plan lit in the middle.
 *
 * The figures are the backend's, from `teaserPlans`; this file only knows the
 * words. When /billing/plans/ cannot be reached the card shows its name and
 * line without a price, rather than a number somebody typed.
 */

export function StoryPricing({
  copy,
  cards,
  locale,
}: {
  copy: HomeCopy["pricing"];
  cards: PricingTeaserPlans;
  locale: Locale;
}) {
  const figures: Record<string, PlanCopy | undefined> = {
    freelancer: cards.studioPlans[0],
    studio: cards.studioPlans[1],
    company: cards.companyPlans[0],
  };

  const offerOn = [...cards.studioPlans, ...cards.companyPlans].some((plan) => Boolean(plan.launchNote));

  return (
    <section id="pricing" className="mk-hs-section" data-reveal>
      <div className="mk-container">
        <div className="mk-hs-split mk-hs-split-low">
          <div>
            <StoryEyebrow tone="amber">{copy.eyebrow}</StoryEyebrow>
            <h2 className="mk-h2 mk-hs-title mt-4 text-[var(--text)] mk-bidi">{copy.title}</h2>
          </div>
          <p className="mk-hs-aside-line mk-page-dir">
            {copy.line}
            {/* The launch offer line only while checkout sells it (a card's launchNote comes from /billing/plans/). */}
            {offerOn ? <> <strong>{copy.lineStrong}</strong></> : null}
          </p>
        </div>

        <div className="mk-hs-plans">
          {copy.plans.map((plan) => {
            const lit = plan.type === "studio";
            const price = figures[plan.type]?.price;
            return (
              <article key={plan.type} className="mk-hs-plan" data-lit={lit}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="mk-hs-plan-name mk-bidi">{plan.name}</h3>
                  {lit ? <span className="mk-hs-plan-tag mk-bidi">{copy.teamTag}</span> : null}
                </div>
                {price ? (
                  <p className="mk-hs-plan-price">
                    <b dir="ltr">{price}</b>
                    <span className="mk-bidi">{plan.unit}</span>
                  </p>
                ) : null}
                <p className="mk-hs-plan-line mk-page-dir">{plan.line}</p>
                <Button cta={plan.cta} locale={locale} variant={lit ? "solid" : "outline"} block className="mt-auto" />
              </article>
            );
          })}
        </div>

        <p className="mk-hs-free mk-page-dir">
          {copy.free} <TextLink cta={copy.compare} locale={locale} />
        </p>
      </div>
    </section>
  );
}

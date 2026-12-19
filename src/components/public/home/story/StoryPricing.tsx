import { Button } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { PlanCopy, PricingTeaserPlans } from "@/content/types";
import type { Locale } from "@/lib/i18n/locales";
import { StoryEyebrow } from "./parts";


export function StoryPricing({
  copy,
  cards,
  offerLine,
  locale,
}: {
  copy: HomeCopy["pricing"];
  cards: PricingTeaserPlans;
  /** The launch offer in the site-wide wording, only while checkout sells it. */
  offerLine?: string;
  locale: Locale;
}) {
  const figures: Record<string, PlanCopy | undefined> = {
    freelancer: cards.studioPlans[0],
    studio: cards.studioPlans[1],
    company: cards.companyPlans[0],
  };

  return (
    <section id="pricing" className="mk-hs-section">
      <div className="mk-container">
        <div className="mk-hs-split mk-hs-split-low">
          <div>
            <StoryEyebrow tone="amber">{copy.eyebrow}</StoryEyebrow>
            <h2 className="mk-h2 mk-hs-title mt-4 text-[var(--text)] mk-bidi">{copy.title}</h2>
          </div>
          <p className="mk-hs-aside-line mk-page-dir">
            {copy.line}
            {/* The launch offer line only while checkout sells it (/billing/plans/ launchOffer). */}
            {offerLine ? <> <strong>{offerLine}</strong></> : null}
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
                    <span className="mk-bidi">{plan.type === "company" ? (locale === "ar" ? "شهرياً لكل علامة" : "per brand per month") : plan.unit}</span>
                  </p>
                ) : null}
                <p className="mk-hs-plan-line mk-page-dir">{plan.line}</p>
                <Button cta={plan.cta} locale={locale} variant={lit ? "solid" : "outline"} block className="mt-auto" />
              </article>
            );
          })}
        </div>

        <p className="mk-hs-free mk-page-dir">
          {copy.free} <Button cta={copy.compare} locale={locale} variant="outline" size="sm" />
        </p>
      </div>
    </section>
  );
}

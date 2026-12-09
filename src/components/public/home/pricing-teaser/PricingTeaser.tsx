"use client";

import type { Locale } from "@/lib/i18n/locales";
import { Words } from "@/components/ui";
import { useState } from "react";
import type { PricingTeaserCopy, PricingTeaserPlans } from "@/content/types";
import { TextLink, Display, INK_55, Lead, Pool } from "../landing";
import { Plan } from "./Plan";

/*
 * Homepage pricing preview — unified with `/pricing` (Pricing v5.2):
 *   - Reads the exact same live `/billing/plans/` figures as `/pricing`.
 *   - Shows all three core plans side by side (Freelancer, Studio, Company)
 *     with the same Monthly / Yearly `.mk-switch` control, `.mk-plan` cards,
 *     `.mk-btn` actions and `.mk-reach` hover feel.
 */

export function PricingTeaser({
  copy,
  cards,
  locale,
}: {
  locale: Locale;
  copy: PricingTeaserCopy;
  cards: PricingTeaserPlans;
}) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const allPlans = [...cards.studioPlans, ...cards.companyPlans];
  const hasYearly = allPlans.some((p) => Boolean(p.yearlyPrice));
  const billingIndex = billing === "yearly" ? 1 : 0;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      style={{
        position: "relative",
        padding: "clamp(72px,10vw,120px) 24px",
        background: "var(--surface-1)",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.06)",
        overflow: "clip",
        textAlign: "center",
      }}
    >
      <Pool
        style={{
          insetInlineStart: "50%",
          top: 120,
          inlineSize: 900,
          blockSize: 520,
          transform: "translateX(calc(-50% * var(--mk-dir)))",
          background:
            "radial-gradient(50% 50% at 50% 50%,rgba(0,153,255,.08),rgba(0,153,255,0) 70%)",
        }}
      />

      <div data-reveal style={{ position: "relative", maxWidth: 1120, margin: "0 auto" }}>
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBlockEnd: 48,
          }}
        >
          <Display id="pricing-heading">
            <span className="mk-bidi">
              <Words>{copy.headline}</Words>
            </span>
          </Display>

          {copy.body ? (
            <Lead style={{ marginBlockStart: 16, maxWidth: "36em" }}>
              {copy.body}
            </Lead>
          ) : null}

          {hasYearly ? (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              <div
                role="radiogroup"
                aria-label={copy.billingLabel}
                className="mk-bill-switch"
              >
                <span
                  aria-hidden="true"
                  className="mk-bill-knob"
                  style={{
                    transform: `translateX(calc(${billingIndex * 100}% * var(--mk-dir)))`,
                  }}
                />
                <button
                  type="button"
                  role="radio"
                  aria-checked={billing === "monthly"}
                  onClick={() => setBilling("monthly")}
                  className="mk-bill-item mk-bidi"
                >
                  {copy.monthlyLabel}
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={billing === "yearly"}
                  onClick={() => setBilling("yearly")}
                  className="mk-bill-item mk-bidi"
                >
                  {copy.yearlyLabel}
                </button>
              </div>
              <span className="mk-p52-save-pill mk-bidi" data-active={billing === "yearly" || undefined}>
                {copy.yearlyBadge}
              </span>
            </div>
          ) : null}
        </div>

        <ul
          className="mk-still grid items-stretch gap-5 lg:grid-cols-3"
          style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            textAlign: "start",
          }}
        >
          {allPlans.map((plan) => (
            <Plan
              key={plan.name}
              plan={plan}
              billing={billing}
              recommendedLabel={copy.recommendedLabel}
              locale={locale}
            />
          ))}
        </ul>

        <div className="mk-still" style={{ marginBlockStart: 32 }}>
          <Lead
            style={{
              marginInline: "auto",
              maxWidth: "42em",
              textAlign: "center",
              fontSize: 15,
              lineHeight: 1.7,
            }}
          >
            {copy.studioNote}
          </Lead>
          <p
            className="mk-bidi"
            style={{
              margin: "8px auto 0",
              maxWidth: "42em",
              textAlign: "center",
              fontSize: 14,
              color: INK_55,
            }}
          >
            {copy.underBoth}{" "}
            <TextLink locale={locale} href={copy.link.href} style={{ fontSize: 14 }}>
              {copy.link.label}
            </TextLink>
          </p>
        </div>
      </div>
    </section>
  );
}

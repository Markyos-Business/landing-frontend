import Link from "next/link";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import type { PlanCopy } from "@/content/types";
import { INK_55 } from "../landing";

export function Plan({
  plan,
  billing,
  recommendedLabel,
  locale,
}: {
  plan: PlanCopy;
  billing: "monthly" | "yearly";
  recommendedLabel: string;
  locale: Locale;
}) {
  const ar = locale === "ar";
  const shownPrice = billing === "yearly" && plan.yearlyPrice ? plan.yearlyPrice : plan.price;
  const shownPeriod = billing === "yearly" && plan.yearlyPrice ? plan.yearlyPeriod : plan.period;
  const altPrice = billing === "yearly" ? plan.price : plan.yearlyPrice;
  const altPeriod = billing === "yearly" ? plan.period : plan.yearlyPeriod;

  return (
    <li
      className={`mk-reach mk-plan mk-spot${plan.recommended ? " mk-plan-lit" : ""}`}
      style={{ padding: "28px 26px 26px" }}
    >
      <div
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}
      >
        <h3 className="mk-h3 mk-bidi" style={{ margin: 0 }}>
          {plan.name}
        </h3>
        {plan.recommended ? (
          <span className="mk-bidi mk-plan-tag">{recommendedLabel}</span>
        ) : null}
      </div>

      {shownPrice ? (
        <div style={{ marginBlockStart: 18 }}>
          <p
            key={`${billing}-${shownPrice}`}
            className="mk-price-tick"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              columnGap: 8,
              rowGap: 4,
              margin: 0,
            }}
          >
            <span className="mk-plan-amount" style={{ fontSize: 40, color: "var(--text)" }}>
              <bdi dir="ltr">{shownPrice}</bdi>
            </span>
            {shownPeriod ? (
              <span
                className="mk-bidi"
                style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.3, color: INK_55 }}
              >
                {shownPeriod}
              </span>
            ) : null}
          </p>
          {altPrice && altPeriod ? (
            <p
              className="mk-page-dir tabular-nums"
              style={{ margin: "6px 0 0", fontSize: 12, color: INK_55 }}
            >
              {ar ? "أو " : "Or "}
              <bdi dir="ltr">{altPrice}</bdi> {altPeriod}
            </p>
          ) : null}
          {billing === "monthly" && plan.launchNote ? (
            <p className="mk-p52-launch-tag mk-bidi mt-2">{plan.launchNote}</p>
          ) : null}
        </div>
      ) : null}

      <dl className="mk-plan-limits" style={{ margin: "20px 0 0", flex: 1 }}>
        {plan.rows.map((row) => (
          <div key={row.label} className="mk-plan-limit">
            <dt className="mk-bidi">{row.label}</dt>
            <dd className="mk-bidi">{row.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mk-page-dir" style={{ margin: "14px 0 0", fontSize: 14, color: INK_55 }}>
        {plan.line}
      </p>

      <Link
        href={localeHref(locale, plan.cta.href)}
        prefetch={false}
        className={`mk-btn mt-6 w-full ${plan.recommended ? "mk-solid" : "mk-outline"}`}
      >
        <span className="mk-bidi">{plan.cta.label}</span>
      </Link>
    </li>
  );
}

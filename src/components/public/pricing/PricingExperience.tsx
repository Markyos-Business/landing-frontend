"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type {
  PricingAudience,
  PricingTab,
  PricingV52Card,
  PricingV52Model,
  CompareCell,
} from "@/content/current-pricing";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { Icon, Mark, NabeehDome, Words } from "@/components/ui";

/*
 * Pricing v5.2 — built strictly in Markyos v2's dark cobalt design language:
 *   - `.mk-aurora` hero glow
 *   - `.mk-switch` sliding segmented controls (Audience 3-tab + Billing Monthly/Yearly)
 *   - `.mk-plan` & `.mk-plan-lit` (Originkit Pricing 04 cobalt sheen & halo)
 *   - Interactive persona matcher that switches tabs & highlights the matching card
 *   - Collapsible sticky-header comparison ledger synced to the active tab
 *   - Nabeeh Dome limits + 14-day trial ledger
 *   - Dynamic per-tab Add-ons + Free badge + Handoff partner reward strip
 *   - Grouped FAQ disclosures + `.mk-deep` cobalt closing call to action
 */

const AUDIENCE_IDS: readonly PricingAudience[] = ["builders", "companies"];

function resolveAudienceParam(raw: string | null): { audience: PricingAudience; focusCardId?: string } | null {
  if (!raw) return null;
  const value = raw.toLowerCase();
  if (value === "freelancer" || value === "freelancers") {
    return { audience: "builders", focusCardId: "freelancer" };
  }
  if (value === "studio" || value === "studios" || value === "builders") {
    return { audience: "builders" };
  }
  if (value === "company" || value === "companies") {
    return { audience: "companies" };
  }
  return null;
}

function tabToAudience(tab: PricingTab): PricingAudience {
  return tab === "companies" ? "companies" : "builders";
}

export function PricingExperience({
  model,
  locale,
}: {
  model: PricingV52Model;
  locale: Locale;
}) {
  const searchParams = useSearchParams();
  const urlState = resolveAudienceParam(
    searchParams.get("tab") ?? searchParams.get("for") ?? searchParams.get("type"),
  );
  const [manualAudience, setManualAudience] = useState<PricingAudience | null>(null);
  const audience: PricingAudience = manualAudience ?? urlState?.audience ?? "builders";
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [highlightedId, setHighlightedId] = useState<string | null>(urlState?.focusCardId ?? null);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-p52-reveal]"));
    const vh = window.innerHeight || 900;
    for (const el of targets) {
      if (el.getBoundingClientRect().top < vh * 0.94) {
        el.setAttribute("data-revealed", "true");
      }
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 },
    );
    for (const el of targets) {
      if (el.getAttribute("data-revealed") !== "true") observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const selectAudience = (next: PricingAudience, focusCardId?: string) => {
    setManualAudience(next);
    setHighlightedId(focusCardId ?? null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", next === "companies" ? "companies" : "studios");
      url.searchParams.delete("for");
      url.searchParams.delete("type");
      window.history.replaceState(null, "", url);
    }
  };

  const audienceIndex = Math.max(0, AUDIENCE_IDS.indexOf(audience));
  const billingIndex = billing === "yearly" ? 1 : 0;
  const activeCards = audience === "companies" ? model.cards.companies : model.cards.builders;
  const activeTable = audience === "companies" ? model.compare.companies : model.compare.builders;
  const activeAddOns = model.addOns.items.filter((a) =>
    audience === "companies"
      ? a.tabs.includes("companies")
      : a.tabs.includes("studios") || a.tabs.includes("freelancers"),
  );

  const isGroupOpen = (tableId: string, gi: number) => openGroups[`${tableId}-${gi}`] ?? gi < 1;
  const allOpen = activeTable.groups.every((_, gi) => isGroupOpen(activeTable.id, gi));
  const toggleAllGroups = () => {
    const next = !allOpen;
    setOpenGroups((prev) => {
      const updated = { ...prev };
      activeTable.groups.forEach((_, gi) => {
        updated[`${activeTable.id}-${gi}`] = next;
      });
      return updated;
    });
  };

  return (
    <div ref={rootRef} className="mk-pricing-v52">
      {/* ── Hero + Two-Tier Controls + 3 Plan Cards (above the fold) ────── */}
      <section className="mk-p52-hero" aria-labelledby="pricing-h1">
        <div className="mk-aurora mk-aurora-live" aria-hidden="true" />
        <div className="mk-container relative z-[1]">
          <div className="mk-seq-load mx-auto max-w-3xl text-center">
            {model.hasLaunchOffer ? (
              <p className="mk-offer-strip mk-p52-offer-pill mk-bidi mx-auto mb-5 inline-flex items-center gap-2">
                <Icon name="star" size={14} className="text-[var(--mk-blue-ink)]" />
                <span>{model.hero.launchStrip}</span>
              </p>
            ) : (
              <p className="mk-eyebrow mk-bidi mb-3 text-[var(--mk-blue-ink)]">{model.hero.eyebrow}</p>
            )}
            <h1 id="pricing-h1" className="mk-display mk-bidi">
              <Words load>{model.hero.headline}</Words>
            </h1>
            <p className="mk-lead mk-bidi mx-auto mt-3 max-w-2xl text-[var(--text-muted)]">
              {model.hero.sub}
            </p>
          </div>

          {/* Primary audience switch (2 categories) + compact secondary billing switch */}
          <div id="plans" className="mk-target mk-load mt-8 flex flex-col items-center justify-center gap-4">
            <div
              role="tablist"
              aria-label={model.controls.tabsLabel}
              className="mk-switch mk-p52-switch-audience"
              style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
            >
              <span
                aria-hidden="true"
                className="mk-switch-knob"
                style={{
                  inlineSize: "calc((100% - 8px) / 2)",
                  transform: `translateX(calc(${audienceIndex * 100}% * var(--mk-dir)))`,
                }}
              />
              {model.controls.audienceTabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`pricing-tab-${item.id}`}
                  aria-selected={audience === item.id}
                  aria-controls="pricing-cards-panel"
                  onClick={() => selectAudience(item.id)}
                  className="mk-switch-item mk-bidi"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {model.hasYearly ? (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <div
                  role="radiogroup"
                  aria-label={model.controls.billingLabel}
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
                    {model.controls.monthlyLabel}
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={billing === "yearly"}
                    onClick={() => setBilling("yearly")}
                    className="mk-bill-item mk-bidi"
                  >
                    {model.controls.yearlyLabel}
                  </button>
                </div>
                <span className="mk-p52-save-pill mk-bidi" data-active={billing === "yearly" || undefined}>
                  {model.controls.yearlyBadge}
                </span>
              </div>
            ) : null}
          </div>

          {/* 3 Cards for Active Category with staggered tab-swap entrance */}
          <div
            key={audience}
            id="pricing-cards-panel"
            role="tabpanel"
            aria-labelledby={`pricing-tab-${audience}`}
            className="mk-stagger-enter mt-8 grid items-stretch gap-5 lg:grid-cols-3"
          >
            {activeCards.map((card, idx) => {
              const isLit = highlightedId ? highlightedId === card.id : Boolean(card.highlighted);
              return (
                <PlanCardView
                  key={`${audience}-${card.id}`}
                  card={card}
                  index={idx}
                  lit={isLit}
                  billing={billing}
                  badgeLabel={model.controls.highlightedBadge}
                  pickIfLabel={model.controls.pickIfLabel}
                  comingSoonLabel={model.controls.comingSoonLabel}
                  locale={locale}
                />
              );
            })}
          </div>

          {audience === "builders" ? (
            <div className="mk-p52-scale-bar mt-5">
              <p className="mk-page-dir text-[length:var(--fs-ui)] text-[var(--text-muted)]">
                {model.buildersScaleNote.lead}
              </p>
              <a href="#extras" className="mk-p52-link mk-bidi shrink-0">
                {model.buildersScaleNote.ctaLabel}
              </a>
            </div>
          ) : null}

          {/* Under every paid card */}
          <ul id="trial" className="mk-p52-trust-strip mk-target mt-7">
            {model.underPaid.map((line) => (
              <li key={line} className="mk-page-dir inline-flex items-center gap-2">
                <Icon name="check" size={14} className="flex-none text-[var(--accent-edge)]" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Launch offer table (live only when checkout activates offer) ── */}
      {model.launchTable ? (
        <section className="mk-p52-band" aria-labelledby="launch-offer-h">
          <div className="mk-container">
            <h2 id="launch-offer-h" className="mk-h2 mk-bidi">{model.launchTable.headline}</h2>
            <div className="mk-table-shell mt-7 overflow-x-auto">
              <table className="mk-p52-table w-full">
                <thead>
                  <tr>
                    {model.launchTable.columns.map((col) => (
                      <th key={col} scope="col" className="mk-bidi">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {model.launchTable.rows.map((r) => (
                    <tr key={r.name}>
                      <th scope="row" className="mk-bidi font-medium">{r.name}</th>
                      <td className="mk-offer-was tabular-nums">{r.usual}</td>
                      <td className="mk-offer-now tabular-nums">{r.launch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mk-bidi mt-4 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{model.launchTable.note}</p>
          </div>
        </section>
      ) : null}

      {/* ── Interactive Persona Matcher ("Which plan is yours?") ─────────── */}
      <section className="mk-p52-band" data-p52-reveal aria-labelledby="which-h">
        <div className="mk-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="which-h" className="mk-h2 mk-bidi">{model.which.headline}</h2>
            <a href="#compare" className="mk-p52-link mk-bidi">
              {model.which.compareLink}
            </a>
          </div>
          <div className="mk-p52-matcher mt-7">
            {model.which.rows.map((row) => {
              const targetAudience = tabToAudience(row.tab);
              const targetCard = row.cardId === "bigger-team" ? "studio" : row.cardId;
              const active = audience === targetAudience && highlightedId === targetCard;
              return (
                <button
                  key={row.who}
                  type="button"
                  data-active={active}
                  onClick={() => {
                    if (row.cardId === "bigger-team") {
                      selectAudience("builders", "studio");
                      document.getElementById("extras")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      return;
                    }
                    selectAudience(targetAudience, targetCard);
                    document.getElementById("plans")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="mk-p52-match-row"
                >
                  <span className="mk-page-dir text-[var(--text-muted)]">{row.who}</span>
                  <span className="mk-page-dir mk-p52-match-plan">{row.plan}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Compare Every Limit (Sticky headers, collapsible groups) ────── */}
      <section id="compare" className="mk-p52-band mk-target" data-p52-reveal aria-labelledby="compare-h">
        <div className="mk-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="compare-h" className="mk-h2 mk-bidi">{model.compare.headline}</h2>
              <p className="mk-bidi mt-2 text-[length:var(--fs-ui)] text-[var(--text-muted)]">
                {activeTable.title}
              </p>
            </div>
            <button type="button" onClick={toggleAllGroups} className="mk-btn mk-btn-sm mk-outline">
              <span className="mk-bidi">{allOpen ? model.compare.collapseAll : model.compare.expandAll}</span>
            </button>
          </div>

          <div className="mk-p52-compare mt-7" data-cols={activeTable.columns.length}>
            <table className="w-full border-collapse">
              <thead className="mk-p52-compare-head">
                <tr>
                  <th scope="col" className="text-start">
                    <span className="mk-sr-only">{model.compare.featureLabel}</span>
                  </th>
                  {activeTable.columns.map((col) => {
                    const shownPrice = billing === "yearly" && col.yearly ? col.yearly : col.monthly;
                    return (
                      <th key={col.id} scope="col" data-lit={col.highlighted || undefined} className="text-center align-bottom">
                        <span className="mk-bidi block font-medium text-[var(--text)]">{col.name}</span>
                        {shownPrice ? (
                          <span className="mk-page-dir mt-0.5 block text-[length:var(--fs-eyebrow)] font-normal text-[var(--text-muted)] tabular-nums">
                            <bdi dir="ltr">{shownPrice}</bdi>
                            {col.unit ? ` ${billing === "yearly" ? (locale === "ar" ? "سنوياً" : "/yr") : col.unit}` : ""}
                          </span>
                        ) : null}
                        <Link
                          href={localeHref(locale, col.cta.href)}
                          prefetch={false}
                          className={`mk-btn mk-btn-sm mt-2.5 hidden sm:inline-flex ${col.highlighted ? "mk-solid" : "mk-outline"}`}
                        >
                          <span className="mk-bidi">{col.cta.label}</span>
                        </Link>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              {activeTable.groups.map((group, gi) => {
                const key = `${activeTable.id}-${gi}`;
                const expanded = isGroupOpen(activeTable.id, gi);
                return (
                  <tbody key={key}>
                    <tr>
                      <th colSpan={activeTable.columns.length + 1} scope="colgroup" className="pt-6 text-start">
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setOpenGroups((prev) => ({ ...prev, [key]: !expanded }))}
                          className="mk-p52-group-btn"
                        >
                          <span className="mk-bidi">{group.title}</span>
                          <Icon name="plus" size={14} className={`transition-transform ${expanded ? "rotate-45" : ""}`} />
                        </button>
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} hidden={!expanded} className="mk-p52-compare-row">
                        <th scope="row" className="mk-page-dir text-start font-normal">
                          <span>{row.label}</span>
                          {row.soon ? (
                            <span className="mk-p52-soon-chip ms-2">{model.controls.comingSoonLabel}</span>
                          ) : null}
                        </th>
                        {row.cells.map((cell, ci) => (
                          <td key={ci} className="text-center">
                            <CompareCellView
                              cell={cell}
                              included={model.compare.includedLabel}
                              notIncluded={model.compare.notIncludedLabel}
                              unlimited={model.compare.unlimitedLabel}
                              comingSoon={model.controls.comingSoonLabel}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                );
              })}
            </table>
          </div>
        </div>
      </section>

      {/* ── How Nabeeh's Limits Work + 14-day Trial Limits Ledger ────────── */}
      <section id="limits" className="mk-p52-band mk-target" data-p52-reveal aria-labelledby="limits-h">
        <div className="mk-container">
          {/* `minmax(0,1fr)` below lg: an implicit `auto` column grew to the
              English headline's min-content and the phone page scrolled
              sideways by 23px (10 Dec 2026). */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5">
                <NabeehDome locale={locale} size={28} />
                <span className="mk-eyebrow mk-bidi text-[var(--mk-blue-ink)]">{model.limits.eyebrow}</span>
              </div>
              <h2 id="limits-h" className="mk-h2 mk-bidi">{model.limits.headline}</h2>
              <ol className="mk-p52-ruled-list mt-7">
                {model.limits.points.map((pt, idx) => (
                  <li key={pt} className="flex items-baseline gap-4">
                    <span className="mk-p52-index flex-none" aria-hidden="true">{`0${idx + 1}`}</span>
                    <span className="mk-page-dir text-[var(--text-muted)]">{pt}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mk-plan p-6 sm:p-7">
              <h3 className="mk-h3 mk-bidi">{model.limits.trialTitle}</h3>
              <div className="mt-5 overflow-x-auto">
                <table className="mk-p52-table w-full">
                  <thead>
                    <tr>
                      {model.limits.trialColumns.map((col, idx) => (
                        <th key={col} scope="col" className={`mk-bidi ${idx > 0 ? "text-center" : "text-start"}`}>
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {model.limits.trialRows.map(([label, flVal, stVal, coVal]) => (
                      <tr key={label}>
                        <th scope="row" className="mk-page-dir text-start font-normal text-[var(--text-muted)]">{label}</th>
                        <td className="text-center tabular-nums text-[var(--text)]">{flVal}</td>
                        <td className="text-center tabular-nums text-[var(--text)]">{stVal}</td>
                        <td className="text-center tabular-nums text-[var(--text)]">{coVal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── When You Need More (Filtered dynamically by active category) ── */}
      <section id="extras" className="mk-p52-band mk-target" data-p52-reveal aria-labelledby="addons-h">
        <div className="mk-container">
          <div className="max-w-2xl">
            <h2 id="addons-h" className="mk-h2 mk-bidi">{model.addOns.headline}</h2>
            <p className="mk-bidi mt-2 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{model.addOns.sub}</p>
          </div>
          <ul className="mt-7 grid items-stretch gap-4 md:grid-cols-2">
            {activeAddOns.map((item) => (
              <li key={item.id} className="mk-p52-addon mk-reach">
                <div className="min-w-0">
                  <p className="mk-page-dir font-medium text-[var(--text)]">{item.name}</p>
                  <p className="mk-page-dir mt-1 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{item.detail}</p>
                </div>
                <div className="mk-p52-addon-price">
                  {item.price ? (
                    <>
                      <span className="mk-plan-amount text-[1.375rem] text-[var(--text)]">
                        <bdi dir="ltr">{item.price}</bdi>
                      </span>
                      <span className="mk-bidi block text-[length:var(--fs-eyebrow)] text-[var(--text-muted)]">{item.cadence}</span>
                    </>
                  ) : (
                    <span className="mk-bidi text-[length:var(--fs-eyebrow)] text-[var(--mk-blue-ink)]">{item.cadence}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="mk-bidi mt-5 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{model.addOns.packNote}</p>
        </div>
      </section>

      {/* ── Clear Billing Ledger ─────────────────────────────────────────── */}
      <section id="billing" className="mk-p52-band mk-target" data-p52-reveal aria-labelledby="billing-h">
        <div className="mk-container">
          <h2 id="billing-h" className="mk-h2 mk-bidi">{model.billing.headline}</h2>
          <dl className="mk-p52-billing-grid mt-8">
            {model.billing.rows.map((row) => (
              <div key={row.term} className="mk-p52-billing-item">
                <dt className="mk-bidi font-medium text-[var(--text)]">{row.term}</dt>
                <dd className="mk-page-dir mt-1.5 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Grouped FAQ Disclosures ──────────────────────────────────────── */}
      <section id="faq" className="mk-p52-band mk-target" data-p52-reveal aria-labelledby="faq-h">
        <div className="mk-container">
          <h2 id="faq-h" className="mk-h2 mk-bidi">{model.faq.headline}</h2>
          <div className="mt-8 grid gap-10 lg:grid-cols-3">
            {model.faq.groups.map((group) => (
              <div key={group.title}>
                <h3 className="mk-eyebrow mk-bidi mb-3 text-[var(--mk-blue-ink)]">{group.title}</h3>
                <div className="border-t border-[var(--hairline-strong)]">
                  {group.items.map((item) => (
                    <details key={item.q} className="group border-b border-[var(--hairline)]">
                      <summary className="mk-faq-summary mk-page-dir flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-medium text-[var(--text)]">
                        <span>{item.q}</span>
                        <Icon
                          name="plus"
                          size={15}
                          className="flex-none text-[var(--text-muted)] transition-transform group-open:rotate-45 group-open:text-[var(--mk-blue-ink)]"
                        />
                      </summary>
                      <p className="mk-page-dir pb-4 text-[length:var(--fs-ui)] leading-relaxed text-[var(--text-muted)]">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Signature v2 `.mk-deep` Glowing Cobalt Last Call ─────────────── */}
      <section className="mk-p52-band pb-20" data-p52-reveal aria-labelledby="pricing-last-call-h">
        <div className="mk-container">
          <div className="mk-deep">
            <span aria-hidden="true" className="mk-deep-wave mk-deep-wave-a" />
            <span aria-hidden="true" className="mk-deep-wave mk-deep-wave-b" />
            <div className="relative max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <Mark size={28} />
                <span className="mk-eyebrow mk-bidi text-[var(--mk-on-deep-soft)]">{model.lastCall.eyebrow}</span>
              </div>
              <h2 id="pricing-last-call-h" className="mk-h2 mk-bidi text-[var(--text)]">
                {model.lastCall.headline}
              </h2>
              <p className="mk-lead mk-bidi mt-3 text-[var(--mk-on-deep-soft)]">
                {model.lastCall.sub}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={localeHref(locale, model.lastCall.studioCta.href)} prefetch={false} className="mk-btn mk-p52-deep-btn">
                  <span className="mk-bidi">{model.lastCall.studioCta.label}</span>
                </Link>
                <Link href={localeHref(locale, model.lastCall.companyCta.href)} prefetch={false} className="mk-btn mk-p52-deep-btn">
                  <span className="mk-bidi">{model.lastCall.companyCta.label}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PlanCardView({
  card,
  index,
  lit,
  billing,
  badgeLabel,
  pickIfLabel,
  comingSoonLabel,
  locale,
}: {
  card: PricingV52Card;
  index: number;
  lit: boolean;
  billing: "monthly" | "yearly";
  badgeLabel: string;
  pickIfLabel: string;
  comingSoonLabel: string;
  locale: Locale;
}) {
  const ar = locale === "ar";
  const shownPrice = billing === "yearly" && card.yearlyPrice ? card.yearlyPrice : card.monthlyPrice;
  const shownUnit = billing === "yearly" && card.yearlyPrice ? card.yearlyUnit : card.monthlyUnit;
  const altPrice =
    !card.free && !card.comingSoon && card.monthlyPrice && card.yearlyPrice
      ? billing === "yearly"
        ? card.monthlyPrice
        : card.yearlyPrice
      : null;
  const altUnit = billing === "yearly" ? card.monthlyUnit : card.yearlyUnit;

  return (
    <article
      className={`mk-reach mk-plan mk-spot p-6 sm:p-7 ${lit ? "mk-plan-lit" : ""}`}
      style={{ "--stagger-i": index } as React.CSSProperties}
      aria-label={card.name}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="mk-h3 mk-bidi">{card.name}</h2>
        {lit && !card.comingSoon && !card.free ? (
          <span className="mk-plan-tag mk-bidi">{badgeLabel}</span>
        ) : card.comingSoon ? (
          <span className="mk-p52-soon-chip mk-bidi">{comingSoonLabel}</span>
        ) : null}
      </div>

      <p className="mk-page-dir mt-1.5 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{card.line}</p>

      <div className="mt-5 min-h-[4.25rem]">
        {card.comingSoon ? (
          <p className="mk-plan-amount mk-bidi text-[2rem] text-[var(--text)]">{comingSoonLabel}</p>
        ) : shownPrice ? (
          <p key={`${billing}-${shownPrice}`} className="mk-price-tick flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="mk-plan-amount text-[2.5rem] text-[var(--text)]">
              <bdi dir="ltr">{shownPrice}</bdi>
            </span>
            {shownUnit ? (
              <span className="mk-bidi text-[length:var(--fs-ui)] text-[var(--text-muted)]">{shownUnit}</span>
            ) : null}
          </p>
        ) : null}
        {altPrice && altUnit ? (
          <p className="mk-page-dir mt-1.5 text-[length:var(--fs-eyebrow)] text-[var(--text-muted)] tabular-nums">
            {ar ? "أو " : "Or "}
            <bdi dir="ltr">{altPrice}</bdi> {altUnit}
          </p>
        ) : card.yearlySubline ? (
          <p className="mk-page-dir mt-1.5 text-[length:var(--fs-eyebrow)] text-[var(--text-muted)] tabular-nums">
            {card.yearlySubline}
          </p>
        ) : null}
        {billing === "monthly" && card.launchMonthlyNote ? (
          <p className="mk-p52-launch-tag mk-bidi mt-2">{card.launchMonthlyNote}</p>
        ) : null}
      </div>

      {card.pickIf ? (
        <dl className="mk-plan-fit mk-p52-fit-rule mt-3">
          <dt className="mk-bidi">{pickIfLabel}</dt>
          <dd className="mk-page-dir">{card.pickIf}</dd>
        </dl>
      ) : null}

      <ul className="mk-plan-limits mt-4 flex-1 content-start">
        {card.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2.5 text-[length:var(--fs-ui)]">
            <Icon name="check" size={16} className="mt-0.5 flex-none text-[var(--accent-edge)]" />
            <span className="mk-page-dir text-[var(--text)]">{bullet}</span>
          </li>
        ))}
      </ul>

      <Link
        href={localeHref(locale, card.cta.href)}
        prefetch={false}
        className={`mk-btn mt-6 w-full ${lit ? "mk-solid" : "mk-outline"}`}
      >
        <span className="mk-bidi">{card.cta.label}</span>
      </Link>
    </article>
  );
}

function CompareCellView({
  cell,
  included,
  notIncluded,
  unlimited,
  comingSoon,
}: {
  cell: CompareCell;
  included: string;
  notIncluded: string;
  unlimited: string;
  comingSoon: string;
}) {
  if (cell.kind === "check") {
    return (
      <>
        <Icon name="check" size={16} className="text-[var(--accent-edge)]" />
        <span className="mk-sr-only">{included}</span>
      </>
    );
  }
  if (cell.kind === "blank") {
    return (
      <>
        <span aria-hidden="true" className="text-[var(--text-faint)]">·</span>
        <span className="mk-sr-only">{notIncluded}</span>
      </>
    );
  }
  if (cell.kind === "soon") {
    return <span className="mk-p52-soon-chip">{comingSoon}</span>;
  }
  if (cell.kind === "infinity") {
    return (
      <>
        <span aria-hidden="true" className="text-[var(--text)]">∞</span>
        <span className="mk-sr-only">{unlimited}</span>
      </>
    );
  }
  return (
    <span className={`mk-bidi tabular-nums ${cell.strong ? "font-medium text-[var(--text)]" : "text-[var(--text-muted)]"}`}>
      {cell.value}
    </span>
  );
}

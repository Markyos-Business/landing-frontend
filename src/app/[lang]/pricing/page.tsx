import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCopyFor } from "@/lib/i18n/dictionary";
import { isLocale, LOCALES, type Locale } from "@/lib/i18n/locales";
import { localeHref } from "@/lib/i18n/href";
import { pageMetadata } from "@/lib/seo";
import { Icon } from "@/components/ui";
import { launchTable, plans, plansView, pricingCopy, PRICING_SLOTS, t } from "@/components/public/pricing/data";
import { fill, fillDeep } from "@/lib/pricing/v5";
import { PricingProvider } from "@/components/public/pricing/PricingState";
import { AddOns, Compare, PlanCards } from "@/components/public/pricing/PlanCards";

/*
 * /pricing, built from markyos_pricing_page_copy_v5_2.md (layout, header,
 * nine cards, the lines under every paid card, add-ons by tab, FAQ) and the
 * deeper sections of site copy v5.3 Part D Page 1 that v5.2 does not
 * contradict. Order and anchors are the deck's:
 *
 *   hero · #trial · launch offer · #plans · which plan · #compare · #limits ·
 *   #add-ons · free badge · #billing · #faq · last call
 *
 * Every figure comes from the backend's /billing/plans/ (src/lib/pricing/live.ts,
 * merged with content/pricing/features.json in src/lib/pricing/v5.ts), and the
 * page shows only what checkout sells now; tests/pricing.test.ts holds it to v5.2.
 */

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = pricingCopy(lang) as unknown as { meta: { title: string; description: string }; hero: { headline: string } };
  return pageMetadata({
    locale: lang,
    path: "/pricing",
    title: copy.meta.title,
    description: await t(lang, copy.meta.description),
    ogTitle: copy.hero.headline,
    available: LOCALES,
  });
}

/* The JSON's sections, typed where the page reads them. */
type Copy = {
  hero: { headline: string; sub: string };
  launchStrip: string;
  tabs: { label: string; freelancers: string; studios: string; companies: string };
  billing: { label: string; monthly: string; yearly: string; yearlyNote: string };
  price: { pickIf: string };
  trial: { headline: string; points: string[] };
  launch: { headline: string; columns: string[]; perBrand: string; note: string };
  which: { headline: string; rows: [string, string][]; link: string };
  compare: { headline: string; feature: string; included: string; notIncluded: string; unlimited: string; soonStrip: string };
  limits: { headline: string; points: string[]; trialTitle: string; trialColumns: string[]; trialRows: string[][] };
  addOns: { headline: string; note: string; none: string; noneNow: string };
  badge: { headline: string; body: string };
  billingInfo: { headline: string; rows: [string, string][] };
  faq: { headline: string; groups: { title: string; items: [string, string, string?][] }[]; securityLink: string };
  lastCall: { studio: string; company: string; note: string };
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mk-h2 mk-bidi">
      {children}
    </h2>
  );
}

export default async function PricingPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const site = await getCopyFor(locale);
  const live = await plans();
  // Every string filled once, so no section can print a raw token; `{price}`
  // and the price line's `{monthly}` / `{yearly}` are per-card slots.
  const c = fillDeep(pricingCopy(locale), live, locale, PRICING_SLOTS) as unknown as Copy;
  const f = (s: string) => fill(s, live, locale);
  // The offer shows only while checkout sells it (scheduled on the backend),
  // and only for the plans it has a launch price for (QA: partial offers).
  const launch = Object.keys(live.launchMonthly ?? {}).length > 0;
  const view = (await plansView(locale, launch));
  const offerFaq = /launch offer|عرض الإطلاق/i;
  // Yearly lines only while checkout sells yearly (security review H1).
  const yearlyLine = /yearly|السنوي|سنوي/i;
  const faqGroups = c.faq.groups.map((g) => ({
    ...g,
    items: g.items.filter(([q, a]) => (launch || (!offerFaq.test(q) && !offerFaq.test(a))) && (view.yearly || (!yearlyLine.test(q) && !yearlyLine.test(a)))),
  }));
  const billingRows = view.yearly ? c.billingInfo.rows : c.billingInfo.rows.filter(([term]) => !yearlyLine.test(term));

  return (
    <PricingProvider>
      {/* Hero */}
      <section className="mk-section pb-0 text-center" aria-labelledby="pricing-h1">
        <div className="mk-container">
          {launch ? <p className="mk-offer-strip mk-bidi mx-auto mb-6 inline-block">{f(c.launchStrip)}</p> : null}
          <h1 id="pricing-h1" className="mk-display mk-bidi">
            {c.hero.headline}
          </h1>
          <p className="mk-lead mk-bidi mx-auto mt-4 max-w-2xl text-[var(--text-muted)]">{c.hero.sub}</p>
        </div>
      </section>

      {/* Plans: three tabs × three cards, the lines under every paid card */}
      <section id="plans" className="mk-section mk-target" aria-label={c.tabs.label}>
        <div className="mk-container">
          <PlanCards
            view={view}
            chips={site.chips}
            locale={locale}
            labels={{ tabs: c.tabs, billing: c.billing, pickIf: c.price.pickIf, launchStrip: f(c.launchStrip) }}
          />
        </div>
      </section>

      {/* 14 day trial */}
      <section id="trial" className="mk-section mk-target" aria-labelledby="trial-h">
        <div className="mk-container grid gap-8 lg:grid-cols-2">
          <H2 id="trial-h">{f(c.trial.headline)}</H2>
          <ul className="grid gap-3">
            {c.trial.points.map((p) => (
              <li key={p} className="mk-bidi flex gap-2">
                <Icon name="check" size={16} className="mt-1 text-[var(--accent)]" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Launch offer, while checkout sells it */}
      {launch ? (
      <section className="mk-section" aria-labelledby="launch-h">
        <div className="mk-container">
          <H2 id="launch-h">{f(c.launch.headline)}</H2>
          <div className="mk-table-shell mt-8 overflow-x-auto">
            <table className="mk-simple-table w-full">
              <thead>
                <tr>
                  {c.launch.columns.map((h) => (
                    <th key={h} scope="col" className="mk-bidi">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(await launchTable(locale)).map((r) => (
                  <tr key={r.id}>
                    <th scope="row" className="mk-bidi">
                      {r.name} {r.perBrand ? c.launch.perBrand : ""}
                    </th>
                    <td data-label={c.launch.columns[1]} className="mk-bidi tabular-nums">{r.usual}</td>
                    <td data-label={c.launch.columns[2]} className="mk-bidi tabular-nums font-medium">{r.launch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mk-bidi mt-4 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{c.launch.note}</p>
        </div>
      </section>
      ) : null}

      {/* Which plan is mine? */}
      <section className="mk-section" aria-labelledby="which-h">
        <div className="mk-container">
          <H2 id="which-h">{c.which.headline}</H2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {c.which.rows.map(([who, plan]) => (
              <li key={who} className="mk-card mk-card-pad mk-bidi">
                <span className="font-medium">{who}</span> {f(plan)}
              </li>
            ))}
          </ul>
          <Link href="#compare" className="mk-bidi mt-6 inline-block font-medium text-[var(--mk-blue-ink)]">
            {c.which.link}
          </Link>
        </div>
      </section>

      {/* Compare every limit */}
      <section id="compare" className="mk-section mk-target" aria-labelledby="compare-h">
        <div className="mk-container">
          <H2 id="compare-h">{c.compare.headline}</H2>
          <div className="mt-8">
            <Compare view={view} labels={c.compare} chips={site.chips} locale={locale} />
          </div>
          <p className="mk-bidi mt-6 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{c.compare.soonStrip}</p>
        </div>
      </section>

      {/* How AI limits work */}
      <section id="limits" className="mk-section mk-target" aria-labelledby="limits-h">
        <div className="mk-container">
          <H2 id="limits-h">{c.limits.headline}</H2>
          <ul className="mt-8 grid gap-3 lg:grid-cols-2">
            {c.limits.points.map((p) => (
              <li key={p} className="mk-bidi mk-card mk-card-pad">
                {p}
              </li>
            ))}
          </ul>
          <h3 className="mk-h3 mk-bidi mt-10">{f(c.limits.trialTitle)}</h3>
          <div className="mk-table-shell mt-4 overflow-x-auto">
            <table className="mk-simple-table w-full">
              <thead>
                <tr>
                  {c.limits.trialColumns.map((h) => (
                    <th key={h} scope="col" className="mk-bidi">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.limits.trialRows.map(([label, ...cells]) => (
                  <tr key={label}>
                    <th scope="row" className="mk-bidi">
                      {label}
                    </th>
                    {cells.map((cell, i) => (
                      <td key={i} data-label={c.limits.trialColumns[i + 1]} className="tabular-nums">
                        {cell ? f(cell) : ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* When you need more, filtered by the active tab */}
      <section id="add-ons" className="mk-section mk-target" aria-labelledby="addons-h">
        <div className="mk-container">
          <H2 id="addons-h">{c.addOns.headline}</H2>
          <div className="mt-8">
            <AddOns view={view} none={c.addOns.none} noneNow={c.addOns.noneNow} />
          </div>
          <p className="mk-bidi mt-4 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{f(c.addOns.note)}</p>
        </div>
      </section>

      {/* The free badge */}
      <section className="mk-section" aria-labelledby="badge-h">
        <div className="mk-container max-w-3xl">
          <H2 id="badge-h">{c.badge.headline}</H2>
          <p className="mk-lead mk-bidi mt-4 text-[var(--text-muted)]">{c.badge.body}</p>
        </div>
      </section>

      {/* Billing */}
      <section id="billing" className="mk-section mk-target" aria-labelledby="billing-h">
        <div className="mk-container">
          <H2 id="billing-h">{c.billingInfo.headline}</H2>
          <dl className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {billingRows.map(([term, def]) => (
              <div key={term}>
                <dt className="inline font-medium">{term}</dt> <dd className="inline text-[var(--text-muted)]">{def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Questions */}
      <section id="faq" className="mk-section mk-target" aria-labelledby="faq-h">
        <div className="mk-container max-w-3xl">
          <H2 id="faq-h">{c.faq.headline}</H2>
          {faqGroups.map((g) => (
            <div key={g.title} className="mt-10">
              <h3 className="mk-h3 mk-bidi">{g.title}</h3>
              {g.items.map(([q, a, href]) => (
                <details key={q} className="border-b border-[var(--hairline-strong)]">
                  <summary className="mk-faq-summary mk-bidi flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium">
                    {q}
                    <Icon name="chevron" size={16} className="mk-nav-chev flex-none text-[var(--text-muted)]" />
                  </summary>
                  <p className="mk-bidi pb-4 text-[var(--text-muted)]">
                    {f(a)}{" "}
                    {href ? (
                      <Link href={localeHref(locale, href)} className="font-medium text-[var(--mk-blue-ink)]">
                        {c.faq.securityLink}
                      </Link>
                    ) : null}
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Last call */}
      <section className="mk-section text-center" aria-label={c.lastCall.studio}>
        <div className="mk-container flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={localeHref(locale, "/start?type=studio")} prefetch={false} className="mk-btn mk-solid">
              <span className="mk-bidi">{c.lastCall.studio}</span>
            </Link>
            <Link href={localeHref(locale, "/start?type=company")} prefetch={false} className="mk-btn mk-solid">
              <span className="mk-bidi">{c.lastCall.company}</span>
            </Link>
          </div>
          <p className="mk-bidi text-[length:var(--fs-ui)] text-[var(--text-muted)]">{f(c.lastCall.note)}</p>
        </div>
      </section>
    </PricingProvider>
  );
}

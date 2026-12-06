"use client";

import Link from "next/link";
import { useState } from "react";
import type { SiteCopy } from "@/content/types";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import type { AddOnRow, Card, Cell, CompareTable, Tab } from "@/lib/pricing/v5";
import { tableFor } from "@/lib/pricing/v5";
import { Chip, Icon } from "@/components/ui";
import type { PlansView } from "./data";
import { Segmented, usePricing } from "./PricingState";

type Labels = {
  tabs: { label: string; freelancers: string; studios: string; companies: string };
  billing: { label: string; monthly: string; yearly: string; yearlyNote: string };
  pickIf: string;
  launchStrip: string;
};

/* ── The cards: tabs, billing toggle, three cards, the lines under them ── */

export function PlanCards({ view, labels, chips, locale }: { view: PlansView; labels: Labels; chips: SiteCopy["chips"]; locale: Locale }) {
  const { tab, setTab, billing, setBilling } = usePricing();
  const cards = view.cards[tab][billing];
  const anyPaid = cards.some((c) => c.paid);

  return (
    <div>
      <div className="flex flex-col items-center gap-4">
        <Segmented<Tab>
          role="tablist"
          label={labels.tabs.label}
          value={tab}
          onChange={setTab}
          controls="plans-panel"
          options={(["freelancers", "studios", "companies"] as const).map((id) => ({ id, label: labels.tabs[id] }))}
        />
        {view.yearly ? <Segmented
          role="radiogroup"
          label={labels.billing.label}
          value={billing}
          onChange={setBilling}
          options={[
            { id: "monthly", label: labels.billing.monthly },
            {
              id: "yearly",
              label: (
                <>
                  {labels.billing.yearly} <span className="text-[var(--text-muted)]">({labels.billing.yearlyNote})</span>
                </>
              ),
            },
          ]}
        /> : null}
      </div>

      <div id="plans-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-10 grid gap-5 lg:grid-cols-3">
        {cards.map((card) => (
          <PlanCard key={`${tab}-${card.id}`} card={card} pickIf={labels.pickIf} chips={chips} locale={locale} />
        ))}
      </div>

      {anyPaid ? (
        <ul className="mk-plan-under mt-6">
          {view.underPaid.map((line) => (
            <li key={line} className="mk-bidi">
              {line}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function PlanCard({ card, pickIf, chips, locale }: { card: Card; pickIf?: string; chips: SiteCopy["chips"]; locale: Locale }) {
  return (
    <article className={`mk-plan p-6 ${card.highlighted ? "mk-plan-lit" : ""}`} aria-label={card.name}>
      <h3 className="mk-h3 mk-bidi">{card.name}</h3>
      <p className="mk-bidi mt-1 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{card.line}</p>

      <div className="mt-6 min-h-[4.5rem]">
        {card.comingSoon ? (
          <Chip chips={chips} />
        ) : (
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="mk-plan-amount mk-bidi text-[2.5rem]">{card.amount}</span>
            {card.unit ? <span className="mk-bidi text-[length:var(--fs-ui)] text-[var(--text-muted)]">{card.unit}</span> : null}
          </p>
        )}
        {card.launchLine ? <p className="mk-bidi mt-2 text-[length:var(--fs-eyebrow)] text-[var(--accent-on-soft)]">{card.launchLine}</p> : null}
      </div>

      {card.pickIf && pickIf ? (
        <p className="mk-bidi mt-4 text-[length:var(--fs-ui)]">
          <span className="text-[var(--text-muted)]">{pickIf}: </span>
          {card.pickIf}
        </p>
      ) : null}

      <ul className="mk-plan-limits mt-5">
        {card.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-[length:var(--fs-ui)]">
            <Icon name="check" size={16} className="mt-0.5 text-[var(--accent)]" />
            <span className="mk-bidi">{b}</span>
          </li>
        ))}
      </ul>

      <Link
        href={localeHref(locale, card.button.href)}
        prefetch={false}
        className={`mk-btn mt-6 w-full ${card.highlighted ? "mk-solid" : "mk-outline"}`}
      >
        <span className="mk-bidi">{card.button.label}</span>
      </Link>
    </article>
  );
}

/* ── When you need more: the rows that match the active tab ─────────────── */

export function AddOns({ view, none, noneNow }: { view: PlansView; none: string; noneNow: string }) {
  const { tab } = usePricing();
  const rows: AddOnRow[] = view.addOns[tab];
  // Freelancer sells none: say so and point to Studio. Elsewhere none are on sale right now.
  if (!rows.length) return <p className="mk-bidi text-[var(--text-muted)]">{tab === "freelancers" ? none : noneNow}</p>;
  return (
    <ul className="mk-table-shell divide-y divide-[var(--hairline)]">
      {rows.map((r) => (
        <li key={r.id} className="grid gap-1 px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
          <div>
            <p className="mk-bidi font-medium">{r.name}</p>
            <p className="mk-bidi text-[length:var(--fs-ui)] text-[var(--text-muted)]">{r.text}</p>
          </div>
          <p className="mk-bidi font-medium tabular-nums">{r.price}</p>
        </li>
      ))}
    </ul>
  );
}

/* ── Compare every limit: sticky plan header, collapsible groups ─────────── */

export function Compare({
  view,
  labels,
  chips,
  locale,
}: {
  view: PlansView;
  labels: { feature: string; included: string; notIncluded: string; unlimited: string };
  chips: SiteCopy["chips"];
  locale: Locale;
}) {
  const { tab, billing } = usePricing();
  const table: CompareTable = view.tables[tableFor(tab)];
  // The column heads: each plan's name, price and button, from the same cards.
  const heads = table.columns.map((id) => {
    const tabOf: Tab = id === "companyFree" || id === "company" ? "companies" : id === "studio" ? "studios" : "freelancers";
    return view.cards[tabOf][billing].find((c) => c.id === id)!;
  });
  // The first two groups start open (the deck's DESIGN note).
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const isOpen = (key: string, i: number) => open[key] ?? i < 2;

  return (
    <div className="mk-compare" data-cols={table.columns.length}>
      <h3 className="mk-h3 mk-bidi mb-4">{table.title}</h3>
      <table className="w-full border-collapse">
        <thead className="mk-compare-head">
          <tr>
            <th scope="col" className="mk-bidi text-start">
              <span className="mk-sr-only">{labels.feature}</span>
            </th>
            {heads.map((c) => (
              <th key={c.id} scope="col" className="text-center align-bottom">
                <span className="mk-bidi block font-medium">{c.name}</span>
                <span className="mk-bidi block text-[length:var(--fs-eyebrow)] font-normal text-[var(--text-muted)]">
                  {c.amount}
                  {c.paid ? ` ${c.unit}` : ""}
                </span>
                <Link href={localeHref(locale, c.button.href)} prefetch={false} className="mk-btn mk-btn-sm mk-outline mt-2 hidden sm:inline-flex">
                  <span className="mk-bidi">{c.button.label}</span>
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        {table.groups.map((g, gi) => {
          const key = `${table.id}-${gi}`;
          const expanded = isOpen(key, gi);
          return (
            <tbody key={key}>
              <tr>
                <th colSpan={table.columns.length + 1} scope="colgroup" className="pt-6 text-start">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen((o) => ({ ...o, [key]: !expanded }))}
                    className="mk-compare-group mk-atomic"
                  >
                    <span className="mk-bidi">{g.title}</span>
                    <Icon name="chevron" size={14} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
                  </button>
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label} hidden={!expanded} className="mk-compare-row">
                  <th scope="row" className="mk-bidi text-start font-normal">
                    {r.label}
                  </th>
                  {r.cells.map((cell, ci) => (
                    <td key={ci} className="text-center">
                      <CellView cell={cell} labels={labels} chips={chips} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}

function CellView({ cell, labels, chips }: { cell: Cell; labels: { included: string; notIncluded: string; unlimited: string }; chips: SiteCopy["chips"] }) {
  if (cell.kind === "check")
    return (
      <>
        <Icon name="check" size={16} className="text-[var(--accent)]" />
        <span className="mk-sr-only">{labels.included}</span>
      </>
    );
  if (cell.kind === "blank") return <span className="mk-sr-only">{labels.notIncluded}</span>;
  if (cell.kind === "soon") return <Chip chips={chips} />;
  if (cell.text === "∞")
    return (
      <>
        <span aria-hidden>∞</span>
        <span className="mk-sr-only">{labels.unlimited}</span>
      </>
    );
  return <span className="mk-bidi tabular-nums">{cell.text}</span>;
}

import Link from "next/link";
import type { SiteCopy } from "@/content/types";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import type { Card } from "@/lib/pricing/v5";
import { Chip, Icon } from "@/components/ui";
import { BrandBrainMap } from "./BrandBrainMap";

/*
 * The homepage's static sections, site copy v5.3 §2.3 and §2.5 to §2.12,
 * server-rendered. Copy comes from content/{ar,en}/home.json word for word;
 * the two motion pieces (the hero, the pinned "one home" story and the
 * Nabeeh map) are client islands beside these.
 */

type Chips = SiteCopy["chips"];

function Head({ id, eyebrow, title, intro }: { id: string; eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <p className="mk-v5-eyebrow mk-bidi mb-3">{eyebrow}</p> : null}
      <h2 id={id} className="mk-h2 mk-bidi">
        {title}
      </h2>
      {intro ? <p className="mk-lead mk-bidi mt-4 text-[var(--text-muted)]">{intro}</p> : null}
    </div>
  );
}

/* 2.3 Problem: brands drift ─────────────────────────────────────────────── */

export function Problem({ copy }: { copy: { headline: string; intro: string; columns: string[]; stops: string[][]; symptoms: string[]; closing: string } }) {
  return (
    <section className="mk-section" aria-labelledby="problem-h">
      <div className="mk-container">
        <Head id="problem-h" title={copy.headline} intro={copy.intro} />
        <div className="mk-table-shell mt-10 overflow-x-auto">
          <table className="mk-simple-table w-full">
            <thead>
              <tr>
                {copy.columns.map((c) => (
                  <th key={c} scope="col" className="mk-bidi">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {copy.stops.map(([stop, tool, what]) => (
                <tr key={stop}>
                  <th scope="row" className="mk-bidi font-medium">
                    {stop}
                  </th>
                  {/* Latin tool names, aligned with their column (`.mk-page-dir`). */}
                  <td data-label={copy.columns[1]} className="mk-page-dir text-[var(--text-muted)]">
                    {tool}
                  </td>
                  <td data-label={copy.columns[2]} className="mk-bidi">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {copy.symptoms.map((s) => (
            <li key={s} className="mk-card mk-card-pad mk-bidi font-medium">
              {s}
            </li>
          ))}
        </ul>
        <p className="mk-lead mk-bidi mt-10 max-w-3xl">{copy.closing}</p>
      </div>
    </section>
  );
}

/* 2.5 Nabeeh: the engine ──────────────────────────────────────────── */

type BrainCopy = {
  eyebrow: string;
  headline: string;
  sub: string;
  mapLabel: string;
  columns: string[];
  map: string[][];
  mapClosing: string;
  forYou: { columns: string[]; rows: string[][] };
  whyNotTitle: string;
  whyNot: string[];
  closing: string;
  limits: string;
  button: string;
  connector: string;
};

export function BrandBrain({ copy, locale }: { copy: BrainCopy; locale: Locale }) {
  return (
    <section className="mk-section" aria-labelledby="brain-h">
      <div className="mk-container">
        <Head id="brain-h" eyebrow={copy.eyebrow} title={copy.headline} intro={copy.sub} />
        <div className="mt-10">
          <BrandBrainMap label={copy.mapLabel} columns={copy.columns} rows={copy.map} />
        </div>
        <p className="mk-lead mk-bidi mt-8 max-w-3xl">{copy.mapClosing}</p>

        <div className="mk-table-shell mt-10 overflow-x-auto">
          <table className="mk-simple-table w-full">
            <thead>
              <tr>
                {/* The row headers are verbs; the corner names them for a
                    screen reader and stays out of sight (A11Y-7). */}
                {copy.forYou.columns.map((c, i) => (
                  <th key={i} scope="col" className="mk-bidi">
                    {i === 0 ? <span className="mk-sr-only">{c}</span> : c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {copy.forYou.rows.map(([verb, a, b]) => (
                <tr key={verb}>
                  <th scope="row" className="mk-bidi font-medium">
                    {verb}
                  </th>
                  <td data-label={copy.forYou.columns[1]} className="mk-bidi">{a}</td>
                  <td data-label={copy.forYou.columns[2]} className="mk-bidi">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mk-h3 mk-bidi mt-12">{copy.whyNotTitle}</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {copy.whyNot.map((line) => (
            <li key={line} className="mk-card mk-card-pad mk-bidi">
              {line}
            </li>
          ))}
        </ul>
        {/* The page's direction, not the first letter's: the Arabic opens
            with "ChatGPT" (see `.mk-page-dir` in tailwind/components/bidi.js). */}
        <p className="mk-h3 mk-page-dir mt-10">{copy.closing}</p>
        <p className="mk-bidi mt-4 max-w-3xl text-[var(--text-muted)]">{copy.limits}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
          <Link href={localeHref(locale, "/platform/nabeeh")} className="mk-btn mk-outline">
            <span className="mk-bidi">{copy.button}</span>
          </Link>
          <p className="mk-bidi text-[length:var(--fs-ui)] text-[var(--text-muted)]">{copy.connector}</p>
        </div>
      </div>
    </section>
  );
}

/* 2.6 Three ways in ────────────────────────────────────────────────────── */

type Way = { audience: string; promise: string; outcome: string; tools: string; button: string; href: string };

export function ThreeWays({ copy, locale }: { copy: { headline: string; startWith: string; cards: Way[] }; locale: Locale }) {
  return (
    <section className="mk-section" aria-labelledby="ways-h">
      <div className="mk-container">
        <Head id="ways-h" title={copy.headline} />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {copy.cards.map((c) => (
            <article key={c.audience} className="mk-card mk-card-pad flex flex-col">
              <p className="mk-v5-eyebrow mk-bidi">{c.audience}</p>
              <h3 className="mk-h3 mk-bidi mt-2">{c.promise}</h3>
              <p className="mk-bidi mt-3 text-[var(--text-muted)]">{c.outcome}</p>
              <p className="mk-bidi mt-4 text-[length:var(--fs-ui)]">
                <span className="text-[var(--text-muted)]">{copy.startWith} </span>
                {c.tools}
              </p>
              <Link href={localeHref(locale, c.href)} prefetch={false} className="mk-btn mk-outline mt-6 self-start">
                <span className="mk-bidi">{c.button}</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 2.7 Comparison ───────────────────────────────────────────────────────── */

export function Comparison({
  copy,
  chips,
  locale,
}: {
  copy: { headline: string; intro: string; columns: string[]; rows: string[][]; footnote: string; link: string };
  chips: Chips;
  locale: Locale;
}) {
  return (
    <section className="mk-section" aria-labelledby="compare-home-h">
      <div className="mk-container">
        <Head id="compare-home-h" title={copy.headline} intro={copy.intro} />
        {/* The one simple table that still scrolls: four columns need 48rem,
            and it only stacks below 40rem. Between the two it swipes, so it
            is a named, focusable region a keyboard can scroll (A11Y-3). */}
        <div role="region" aria-labelledby="compare-home-h" tabIndex={0} className="mk-table-shell mt-10 overflow-x-auto">
          <table className="mk-simple-table mk-v5-compare w-full">
            <thead>
              <tr>
                {copy.columns.map((c) => (
                  <th key={c} scope="col" className="mk-bidi">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {copy.rows.map(([task, today, inMarkyos, change]) => {
                // "soon:" marks a feature that is not live: it carries the chip.
                const soon = inMarkyos.startsWith("soon:");
                return (
                  <tr key={task}>
                    <th scope="row" className="mk-bidi font-medium">
                      {task}
                    </th>
                    {/* Page direction, not first-strong: «ChatGPT وClaude، …» is Arabic. */}
                    <td data-label={copy.columns[1]} className="mk-page-dir text-[var(--text-muted)]">{today}</td>
                    <td data-label={copy.columns[2]} className="mk-bidi">
                      {soon ? <Chip chips={chips} className="me-2" /> : null}
                      {soon ? inMarkyos.slice(5) : inMarkyos}
                    </td>
                    <td data-label={copy.columns[3]} className="mk-bidi">{change}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mk-bidi mt-4 text-[length:var(--fs-eyebrow)] text-[var(--text-muted)]">
          {copy.footnote}{" "}
          <Link href={localeHref(locale, "/compare")} className="mk-v5-link">
            {copy.link}
          </Link>
        </p>
      </div>
    </section>
  );
}

/* 2.8 What Markyos doesn't replace ─────────────────────────────────────── */

export function NotReplaced({ copy }: { copy: { headline: string; items: string[][] } }) {
  return (
    <section className="mk-section" aria-labelledby="not-replaced-h">
      <div className="mk-container">
        <Head id="not-replaced-h" title={copy.headline} />
        <dl className="mt-8 grid gap-4 md:grid-cols-3">
          {copy.items.map(([item, text]) => (
            <div key={item} className="mk-card mk-card-pad">
              <dt className="mk-h3 mk-bidi">{item}</dt>
              <dd className="mk-bidi mt-2 text-[var(--text-muted)]">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* 2.9 Built in both languages ──────────────────────────────────────────── */

export function Bilingual({ copy, locale }: { copy: { headline: string; body: string[]; points: string[]; link: string }; locale: Locale }) {
  return (
    <section className="mk-section" aria-labelledby="bilingual-h">
      <div className="mk-container grid gap-10 lg:grid-cols-2">
        <div>
          <Head id="bilingual-h" title={copy.headline} />
          {copy.body.map((p) => (
            <p key={p} className="mk-bidi mt-4 text-[var(--text-muted)]">
              {p}
            </p>
          ))}
          <Link href={localeHref(locale, "/platform/arabic")} className="mk-v5-link mt-6 inline-block">
            {copy.link}
          </Link>
        </div>
        <ul className="grid content-start gap-3">
          {copy.points.map((p) => (
            <li key={p} className="mk-card mk-card-pad mk-bidi flex items-start gap-3">
              <Icon name="check" size={18} className="mt-0.5 text-[var(--accent)]" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 2.10 Pricing: three cards, figures from plans.json ───────────────────── */

export function Pricing({
  copy,
  cards,
  locale,
}: {
  copy: { headline: string; sub: string; limits: Record<string, string[]>; who: Record<string, string>; under: string; link: string };
  cards: Card[];
  locale: Locale;
}) {
  return (
    <section className="mk-section" aria-labelledby="pricing-home-h">
      <div className="mk-container">
        <Head id="pricing-home-h" title={copy.headline} intro={copy.sub} />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {cards.map((card) => (
            <article key={card.id} className={`mk-plan p-6 ${card.id === "studio" ? "mk-plan-lit" : ""}`} aria-label={card.name}>
              <h3 className="mk-h3 mk-bidi">{card.name}</h3>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
                <span className="mk-plan-amount mk-bidi text-[2.25rem]">{card.amount}</span>
                <span className="mk-bidi text-[length:var(--fs-ui)] text-[var(--text-muted)]">{card.unit}</span>
              </p>
              <ul className="mt-4 space-y-1">
                {copy.limits[card.id].map((l) => (
                  <li key={l} className="mk-bidi text-[length:var(--fs-ui)] font-medium">
                    {l}
                  </li>
                ))}
              </ul>
              <p className="mk-bidi mt-3 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{copy.who[card.id]}</p>
              <Link href={localeHref(locale, card.button.href)} prefetch={false} className={`mk-btn mt-6 w-full ${card.id === "studio" ? "mk-solid" : "mk-outline"}`}>
                <span className="mk-bidi">{card.button.label}</span>
              </Link>
            </article>
          ))}
        </div>
        <p className="mk-bidi mt-6 text-[length:var(--fs-ui)] text-[var(--text-muted)]">
          {copy.under}{" "}
          <Link href={localeHref(locale, "/pricing")} className="mk-v5-link">
            {copy.link}
          </Link>
        </p>
      </div>
    </section>
  );
}

/* 2.11 Questions ───────────────────────────────────────────────────────── */

export function Questions({ copy, locale }: { copy: { headline: string; items: string[][] }; locale: Locale }) {
  return (
    <section className="mk-section" aria-labelledby="faq-home-h">
      <div className="mk-container max-w-3xl">
        <Head id="faq-home-h" title={copy.headline} />
        <div className="mt-8">
          {copy.items.map(([q, a, href, linkLabel]) => (
            <details key={q} className="border-b border-[var(--hairline-strong)]">
              <summary className="mk-faq-summary mk-bidi flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium">
                {q}
                <Icon name="chevron" size={16} className="mk-nav-chev flex-none text-[var(--text-muted)]" />
              </summary>
              <p className="mk-bidi pb-4 text-[var(--text-muted)]">
                {a}
                {href ? (
                  <>
                    {" "}
                    <Link href={localeHref(locale, href)} className="mk-v5-link">
                      {linkLabel}
                    </Link>
                  </>
                ) : null}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 2.12 Last call ───────────────────────────────────────────────────────── */

export function LastCall({
  copy,
  buttons,
  locale,
}: {
  copy: { eyebrow: string; headline: string; sub: string; note: string };
  buttons: { studio: string; company: string };
  locale: Locale;
}) {
  return (
    <section className="mk-section text-center" aria-labelledby="last-call-h">
      <div className="mk-container flex flex-col items-center">
        <p className="mk-v5-eyebrow mk-bidi">{copy.eyebrow}</p>
        <h2 id="last-call-h" className="mk-h2 mk-bidi mt-3">
          {copy.headline}
        </h2>
        <p className="mk-lead mk-bidi mt-4 max-w-2xl text-[var(--text-muted)]">{copy.sub}</p>
        <div className="mk-v5-buttons mt-8">
          <Link href={localeHref(locale, "/start?type=studio")} prefetch={false} className="mk-btn mk-solid">
            <span className="mk-bidi">{buttons.studio}</span>
          </Link>
          <Link href={localeHref(locale, "/start?type=company")} prefetch={false} className="mk-btn mk-solid">
            <span className="mk-bidi">{buttons.company}</span>
          </Link>
        </div>
        <p className="mk-bidi mt-4 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{copy.note}</p>
      </div>
    </section>
  );
}

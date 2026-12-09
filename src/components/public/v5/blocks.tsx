import Link from "next/link";
import type { ReactNode } from "react";
import type { SiteCopy } from "@/content/types";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { Chip, Icon, NabeehFace } from "@/components/ui";

/*
 * The v5 page vocabulary, shared by the audience pages (Part B), the
 * feature pages (Part C) and the company and resource pages (Parts D, E).
 * Server components, tokens only, logical properties only; copy arrives
 * already filled from plans.json (src/components/public/v5/copy.ts).
 */

type L = { label: string; href: string };

export function PageHero({
  headline,
  sub,
  button,
  locale,
  eyebrow,
  chip,
  figure,
  children,
}: {
  /** Shown above the eyebrow: Nabeeh's face on the page that sells Nabeeh. */
  figure?: ReactNode;
  headline: string;
  sub?: string;
  button?: L;
  locale: Locale;
  eyebrow?: string;
  chip?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="mk-section pb-8 text-center" aria-labelledby="page-h1">
      <div className="mk-container flex flex-col items-center">
        {figure ? <div className="mb-6">{figure}</div> : null}
        {eyebrow ? <p className="mk-v5-eyebrow mk-bidi mb-3">{eyebrow}</p> : null}
        {chip ? <div className="mb-4">{chip}</div> : null}
        <h1 id="page-h1" className="mk-display mk-bidi max-w-4xl">
          {headline}
        </h1>
        {sub ? <p className="mk-lead mk-bidi mt-5 max-w-2xl text-[var(--text-muted)]">{sub}</p> : null}
        {button ? (
          <Link href={localeHref(locale, button.href)} prefetch={false} className="mk-btn mk-solid mt-8">
            <span className="mk-bidi">{button.label}</span>
          </Link>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ id, title, intro }: { id: string; title?: string; intro?: string }) {
  if (!title && !intro) return null;
  return (
    <div className="max-w-3xl">
      {title ? (
        <h2 id={id} className="mk-h2 mk-bidi">
          {title}
        </h2>
      ) : null}
      {intro ? <p className="mk-lead mk-bidi mt-4 text-[var(--text-muted)]">{intro}</p> : null}
    </div>
  );
}

/** Linked cards: the audience's four features, the hub's three doors. */
export function LinkedCards({
  id,
  headline,
  items,
  more,
  note,
  noteSoon,
  locale,
  chips,
}: {
  id: string;
  headline?: string;
  items: { title: string; text: string; href: string; soon?: boolean }[];
  more?: L;
  note?: string;
  /** A Coming soon item after the note, with its chip (the deck's placement). */
  noteSoon?: string;
  locale: Locale;
  chips?: SiteCopy["chips"];
}) {
  return (
    <section className="mk-section" aria-labelledby={headline ? id : undefined}>
      <div className="mk-container">
        <SectionHead id={id} title={headline} />
        <ul className={`mt-10 grid gap-4 sm:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {items.map((c) => (
            <li key={c.href + c.title}>
              <Link href={localeHref(locale, c.href)} className="mk-card mk-card-pad mk-v5-linkcard flex h-full flex-col">
                <span className="mk-h3 mk-bidi flex items-center gap-2">
                  {c.title}
                  {c.soon && chips ? <Chip chips={chips} /> : null}
                </span>
                <span className="mk-bidi mt-2 text-[var(--text-muted)]">{c.text}</span>
              </Link>
            </li>
          ))}
        </ul>
        {note ? (
          <p className="mk-bidi mt-6 max-w-3xl text-[var(--text-muted)]">
            {note}
            {noteSoon ? (
              <>
                {" "}
                {chips ? <Chip chips={chips} /> : null} {noteSoon}
              </>
            ) : null}
          </p>
        ) : null}
        {more ? (
          <Link href={localeHref(locale, more.href)} className="mk-v5-link mk-tap-block mt-6">
            {more.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}

/** "Nabeeh with you" / "Nabeeh here": the engine, on this page. */
export function BrainBlock({ title, body, link, locale, chip }: { title: string; body: string; link?: L; locale: Locale; chip?: ReactNode }) {
  return (
    <section className="mk-section pt-0" aria-label={title}>
      <div className="mk-container">
        <div className="mk-v5-brainblock">
          {/* The title says "Nabeeh", so the face stays out of the accessibility tree. */}
          <NabeehFace size={48} locale={locale} label="" appear={false} />
          <div>
            <p className="mk-h3 mk-bidi">{title}</p>
            <p className="mk-bidi mt-2 text-[var(--text-muted)]">
              {chip ? <span className="me-2">{chip}</span> : null}
              {body}
            </p>
            {link ? (
              <Link href={localeHref(locale, link.href)} className="mk-v5-link mk-tap-block mt-3">
                {link.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/** A heading, paragraphs, optional rows and a link: the difference block and its kin. */
export function TextBlock({
  id,
  headline,
  body,
  rows,
  link,
  locale,
}: {
  id: string;
  headline?: string;
  body: string[];
  rows?: { lead?: string; text: string; href?: string }[];
  link?: L;
  locale: Locale;
}) {
  return (
    <section className="mk-section" aria-labelledby={headline ? id : undefined} aria-label={headline ? undefined : body[0]?.slice(0, 40)}>
      <div className="mk-container">
        <SectionHead id={id} title={headline} />
        {body.map((p) => (
          <p key={p} className="mk-lead mk-bidi mt-4 max-w-3xl">
            {p}
          </p>
        ))}
        {rows?.length ? (
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {rows.map((r) => {
              const body = (
                <>
                  {r.lead ? <b className="font-medium">{r.lead}</b> : null} {r.text}
                </>
              );
              return (
                <li key={r.text}>
                  {r.href ? (
                    <Link href={localeHref(locale, r.href)} className="mk-card mk-card-pad mk-v5-linkcard mk-bidi block h-full">
                      {body}
                    </Link>
                  ) : (
                    <p className="mk-card mk-card-pad mk-bidi h-full">{body}</p>
                  )}
                </li>
              );
            })}
          </ul>
        ) : null}
        {link ? (
          <Link href={localeHref(locale, link.href)} className="mk-v5-link mk-tap-block mt-6">
            {link.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}

/** The one-line pricing strip, with figures from plans.json. */
export function PricingStrip({ lines, link, locale, label }: { lines: string[]; link: L; locale: Locale; label: string }) {
  return (
    <section className="mk-section py-8" aria-label={label}>
      <div className="mk-container">
        <div className="mk-plan-strip">
          <div className="grid gap-1">
            {lines.map((l, i) => (
              <p key={l} className={`mk-bidi ${i === 0 ? "font-medium" : "text-[length:var(--fs-ui)] text-[var(--text-muted)]"}`}>
                {l}
              </p>
            ))}
          </div>
          <Link href={localeHref(locale, link.href)} className="mk-btn mk-outline">
            <span className="mk-bidi">{link.label}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Questions, as a disclosure list. */
export function Faq({ id, title, items }: { id: string; title: string; items: string[][] }) {
  return (
    <section className="mk-section" aria-labelledby={id}>
      <div className="mk-container max-w-3xl">
        <h2 id={id} className="mk-h2 mk-bidi">
          {title}
        </h2>
        <div className="mt-6">
          {items.map(([q, a]) => (
            <details key={q} className="border-b border-[var(--hairline-strong)]">
              <summary className="mk-faq-summary mk-bidi flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium">
                {q}
                <Icon name="chevron" size={16} className="mk-nav-chev flex-none text-[var(--text-muted)]" />
              </summary>
              <p className="mk-bidi pb-4 text-[var(--text-muted)]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LastCall({ headline, button, note, locale }: { headline: string; button: L; note?: string; locale: Locale }) {
  return (
    <section className="mk-section text-center" aria-labelledby="last-call-h">
      <div className="mk-container flex flex-col items-center">
        <h2 id="last-call-h" className="mk-h2 mk-bidi max-w-3xl">
          {headline}
        </h2>
        <Link href={localeHref(locale, button.href)} prefetch={false} className="mk-btn mk-solid mt-8">
          <span className="mk-bidi">{button.label}</span>
        </Link>
        {note ? <p className="mk-bidi mt-4 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{note}</p> : null}
      </div>
    </section>
  );
}

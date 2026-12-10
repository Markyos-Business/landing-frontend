import Link from "next/link";
import type { ReactNode } from "react";
import { Card, Glow, Icon, NabeehFace } from "@/components/ui";
import type { NotFoundCopy } from "@/content/not-found";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";

/*
 * The 404 (redesigned 10 Dec 2026), shared by the localized page
 * (src/app/[lang]/not-found.tsx, inside the header and footer) and the global
 * one (src/app/global-not-found.tsx, for a path outside both editions).
 *
 * One job: get the visitor somewhere useful in one click. So it says plainly
 * what happened, offers home and a person to ask, and lays out the four pages
 * people most often wanted, as cards rather than a row of small links. No
 * arrows on the cards: the site dropped them on 6 Nov 2026 (see Icon.tsx).
 *
 * Nabeeh sits over an outlined "404" in his asking look: the brand's own
 * character admitting the page isn't there, which is warmer than an icon and
 * truer than a joke. The numerals are drawn as an outline in the hairline
 * colour so they read as a shape behind him, not as a second headline.
 *
 * `plain` renders <a> instead of <Link>: the global 404 runs outside the
 * locale layout, where a full navigation into the edition is what we want.
 */
export function NotFoundView({
  locale,
  copy,
  headingId,
  plain = false,
  headingLevel = "h1",
}: {
  locale: Locale;
  copy: NotFoundCopy;
  headingId: string;
  plain?: boolean;
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;

  return (
    <section aria-labelledby={headingId} className="relative isolate overflow-clip">
      <div className="mk-aurora" aria-hidden="true" />
      <Glow className="mk-hero-wash mk-center-x -top-40 w-[min(62rem,110%)]" />

      <div className="mk-container relative flex flex-col items-center pb-20 pt-16 text-center sm:pb-28 sm:pt-24">
        <div className="mk-seq-load flex flex-col items-center">
          {/* The mark: outlined numerals with Nabeeh in front of them. */}
          <div className="relative grid place-items-center" aria-hidden="true">
            <span className="mk-nf-numerals select-none">404</span>
            <span className="absolute inset-0 grid place-items-center">
              <NabeehFace state="asking" size={112} locale={locale} label="" />
            </span>
          </div>

          <p className="mk-eyebrow mk-bidi mt-8">{copy.eyebrow}</p>
          <Heading id={headingId} className="mk-load-move mk-h2 mk-bidi mt-4 max-w-[40rem]">
            {copy.title}
          </Heading>
          <p className="mk-load-move mk-lead mk-bidi mt-5 max-w-[36rem]">{copy.body}</p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <To locale={locale} plain={plain} href="/" className="mk-btn mk-solid">
              <span className="mk-bidi">{copy.home}</span>
            </To>
            <To locale={locale} plain={plain} href={copy.secondary.href} className="mk-btn mk-outline">
              <span className="mk-bidi">{copy.secondary.label}</span>
            </To>
          </div>
        </div>

        <nav aria-label={copy.cardsLabel} className="mt-16 w-full max-w-[64rem] sm:mt-20">
          {/* On load, not on scroll: this page is often too short to scroll,
              and a scroll-driven reveal would leave the cards half-faded. */}
          <ul className="mk-seq-load grid gap-4 text-start sm:grid-cols-2 lg:grid-cols-4">
            {copy.cards.map((card) => (
              <Card key={card.href} as="li" className="mk-reach relative flex flex-col">
                <span className="mk-card-icon" aria-hidden="true">
                  <Icon name={card.icon} size={19} />
                </span>
                <To locale={locale} plain={plain} href={card.href} className="mk-nf-card-link mk-h3 mk-bidi">
                  {card.title}
                </To>
                <p className="mk-card-sub mk-bidi mt-2">{card.line}</p>
              </Card>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

/** A link into the visitor's edition: <Link> inside the layout, <a> outside it. */
function To({ locale, plain, href, className, children }: { locale: Locale; plain: boolean; href: string; className: string; children: ReactNode }) {
  return plain ? (
    <a href={localeHref(locale, href)} className={className}>
      {children}
    </a>
  ) : (
    <Link href={localeHref(locale, href)} className={className}>
      {children}
    </Link>
  );
}

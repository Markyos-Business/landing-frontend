import Link from "next/link";
import type { ReactNode } from "react";
import type { NotFoundCopy } from "@/content/not-found";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";

/*
 * The 404, one design for both 404 pages: the localized one
 * (src/app/[lang]/not-found.tsx, inside the header and footer) and the global
 * one (src/app/global-not-found.tsx, for a path outside both editions, which
 * shows only the visitor's edition).
 *
 * A big "404", the line, a way home and two links. Nothing else: its one job
 * is to get the visitor somewhere useful in one click (10 Dec 2026, the
 * owner's call over a busier version with cards).
 *
 * `plain` renders <a> instead of <Link>: the global 404 runs outside the
 * locale layout, where a full navigation into the edition is what we want.
 */
export function NotFoundView({
  locale,
  copy,
  headingId,
  plain = false,
}: {
  locale: Locale;
  copy: NotFoundCopy;
  headingId: string;
  plain?: boolean;
}) {
  return (
    <section aria-labelledby={headingId} className="relative overflow-clip">
      <div className="mk-container">
        <div className="mk-seq-load mk-measure py-16 sm:py-24">
          {/* A div, not a <p>: paragraphs take their direction from their
              text (bidi.js, plaintext), and digits alone would read as
              left-to-right and sit on the left of the Arabic page. As a div
              it follows the page; the digits stay isolated left to right. */}
          <div className="mk-display text-[clamp(6rem,18vw,11rem)] leading-none tabular-nums">
            <bdi dir="ltr">404</bdi>
          </div>
          <h1 id={headingId} className="mk-h2 mk-bidi mt-6">
            {copy.title}
          </h1>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <To locale={locale} plain={plain} href="/" className="mk-btn mk-solid">
              <span className="mk-bidi">{copy.home}</span>
            </To>
            {copy.links.map((link) => (
              <To
                key={link.href}
                locale={locale}
                plain={plain}
                href={link.href}
                className="mk-bidi text-sm font-medium text-[var(--accent-text)] transition-colors hover:text-[var(--accent-on-soft)] group-hover:text-[var(--accent-on-soft)]"
              >
                {link.label}
              </To>
            ))}
          </div>
        </div>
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

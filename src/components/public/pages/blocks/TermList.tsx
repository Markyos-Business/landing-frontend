import Link from "next/link";
import type { TermItem } from "@/content/pages/types";
import { Chip } from "@/components/ui";
import { localeHref } from "@/lib/i18n/href";
import type { Ctx } from "./shared";

/* ── terms ────────────────────────────────────────────────────────────────── */

/*
 * A list of short terms. When any of them leads somewhere, the list becomes
 * cards (9 Dec 2026): the one with a link is the link, with its label set as
 * a quiet underlined line and no arrow, and the rest are cards beside it so
 * the row stays one shape. A list with no links stays plain text.
 *
 * Carded, it is a list of cards rather than a <dl>: a link may not wrap a
 * <dt> and its <dd>, so the term and its line become a title and a body.
 */
export function TermList({ items, ctx, cols = 2 }: { items: TermItem[]; ctx: Ctx; cols?: 1 | 2 | 3 }) {
  const carded = items.some((item) => item.cta);
  const grid =
    cols === 1
      ? "mk-measure"
      : cols === 3
        ? `grid ${carded ? "gap-4" : "gap-x-10 gap-y-8"} sm:grid-cols-2 lg:grid-cols-3`
        : `grid ${carded ? "gap-4" : "gap-x-12 gap-y-8"} md:grid-cols-2`;

  if (carded) {
    return (
      <ul className={`mk-wipe-seq ${cols === 1 ? "grid gap-4 mk-measure" : grid}`}>
        {items.map((item) => {
          const body = (
            <>
              <p className="mk-hs-card-title mk-bidi flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="mk-bidi">{item.term}</span>
                {item.feature ? <Chip feature={item.feature} chips={ctx.chips} /> : null}
              </p>
              {item.body ? <p className="mk-hs-card-body mk-page-dir">{item.body}</p> : null}
            </>
          );
          return (
            <li key={item.term} className="flex">
              {item.cta ? (
                <Link
                  href={localeHref(ctx.locale, item.cta.href)}
                  className="mk-hs-card mk-page-card mk-page-card-link"
                >
                  {body}
                  <span className="mk-page-card-more mk-bidi">{item.cta.label}</span>
                </Link>
              ) : (
                <div className="mk-hs-card mk-page-card">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <dl className={`mk-seq ${grid}`}>
      {items.map((item) => (
        <div key={item.term} className={cols === 1 ? "mt-6 first:mt-0" : undefined}>
          <dt className="mk-bidi flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.9375rem] font-medium leading-[1.45] text-[var(--text)]">
            <span className="mk-bidi">{item.term}</span>
            {item.feature ? <Chip feature={item.feature} chips={ctx.chips} /> : null}
          </dt>
          {item.body ? (
            <dd className="mk-page-dir mt-2 text-[0.9375rem] leading-[1.65] text-[var(--text-muted)]">
              {item.body}
            </dd>
          ) : null}
        </div>
      ))}
    </dl>
  );
}

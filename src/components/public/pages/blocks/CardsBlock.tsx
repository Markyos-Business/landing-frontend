import Link from "next/link";
import type { ReactNode } from "react";
import { Words, Chip, Section, SectionHead } from "@/components/ui";
import type { PageBlock } from "@/content/pages/types";
import { localeHref } from "@/lib/i18n/href";
import { T, Note, type Ctx } from "./shared";

/* ── cards ────────────────────────────────────────────────────────────────── */

/*
 * Cards in the homepage's language (9 Dec 2026): an edged card with no icon
 * tile, a title and a line. A card that leads somewhere is itself the link,
 * so there is no «التفاصيل» button inside it and no arrow; the edge lights
 * on hover instead. Bullets are rows divided by hairlines, not dotted.
 */
export function CardsBlock({
  block,
  ctx,
  headingId,
  white,
}: {
  block: Extract<PageBlock, { kind: "cards" }>;
  ctx: Ctx;
  headingId: string;
  white: boolean;
}) {
  const cols = block.cols ?? 3;
  const grid =
    cols === 2
      ? "md:grid-cols-2"
      : cols === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 lg:grid-cols-3";
  const Title = block.title ? "h3" : "h2";

  return (
    <Section id={block.id} labelledBy={block.title ? headingId : undefined} white={white}>
      {block.title ? (
        <SectionHead
          id={headingId}
          eyebrow={block.eyebrow}
          title={
            <T>
              <Words>{block.title}</Words>
            </T>
          }
          lead={block.lead}
          align="start"
        />
      ) : null}

      <ul className={`${block.title ? "mt-11" : ""} mk-wipe-seq grid gap-4 ${grid}`}>
        {block.items.map((item) => {
          const inner: ReactNode = (
            <>
              {item.feature ? (
                <Chip feature={item.feature} chips={ctx.chips} className="mb-4 self-start" />
              ) : null}
              <Title className="mk-hs-card-title mk-bidi">{item.title}</Title>
              {item.body ? <p className="mk-hs-card-body mk-page-dir">{item.body}</p> : null}
              {item.bullets?.length ? (
                <ul className="mk-page-bullets">
                  {item.bullets.map((b) => (
                    <li key={b} className="mk-bidi">
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.note ? <p className="mk-page-card-note mk-bidi">{item.note}</p> : null}
            </>
          );
          return (
            <li key={item.title} className="flex">
              {item.cta ? (
                <Link
                  href={localeHref(ctx.locale, item.cta.href)}
                  className="mk-hs-card mk-page-card mk-page-card-link"
                >
                  {inner}
                  <span className="mk-page-card-more mk-bidi">{item.cta.label}</span>
                </Link>
              ) : (
                <div className="mk-hs-card mk-page-card">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>

      {block.note ? <Note className="mk-rise mt-7">{block.note}</Note> : null}
    </Section>
  );
}

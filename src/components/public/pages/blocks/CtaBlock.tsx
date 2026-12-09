import type { PageBlock } from "@/content/pages/types";
import { Button } from "@/components/ui";
import { Note, type Ctx } from "./shared";

/* ── cta ──────────────────────────────────────────────────────────────────── */

/*
 * The last call, as the homepage ends (9 Dec 2026): the line at the start
 * edge, the buttons at the end edge, and the blue light rising under them.
 * It replaces `.mk-deep`, the inverted blue panel, so every page now closes
 * the way the homepage does instead of on a box of its own.
 *
 * The first button is the blue one; every other button and link is the
 * ghost one, which is the homepage's pair.
 */
export function CtaBlock({
  block,
  ctx,
  headingId,
}: {
  block: Extract<PageBlock, { kind: "cta" }>;
  ctx: Ctx;
  headingId: string;
}) {
  const [first, ...rest] = [...(block.buttons ?? []), ...(block.links ?? [])];

  return (
    <section
      id={block.id}
      aria-labelledby={block.title ? headingId : undefined}
      className="mk-hs-final"
    >
      <div className="mk-hs-final-glow" aria-hidden="true" />
      <div className="mk-container relative z-[1] flex flex-wrap items-center justify-between gap-6">
        {block.title || block.lead ? (
          <div className="max-w-[44rem]">
            {block.title ? (
              <h2 id={headingId} className="mk-h2 mk-hs-final-title text-[var(--text)] mk-bidi">
                {block.title}
              </h2>
            ) : null}
            {block.lead ? <p className="mk-hs-lead mk-page-dir mt-4">{block.lead}</p> : null}
          </div>
        ) : null}
        {first ? (
          <div className="mk-cta-buttons">
            <Button cta={first} locale={ctx.locale} variant="solid" />
            {rest.map((cta) => (
              <Button key={cta.href + cta.label} cta={cta} locale={ctx.locale} variant="outline" />
            ))}
          </div>
        ) : null}
        {block.note ? <Note className="basis-full">{block.note}</Note> : null}
      </div>
    </section>
  );
}

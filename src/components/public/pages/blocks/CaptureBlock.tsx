import Link from "next/link";
import type { PageBlock } from "@/content/pages/types";
import { CaptureFrame } from "@/components/ui/brand/CaptureFrame";
import { localeHref } from "@/lib/i18n/href";
import { Section } from "@/components/ui";
import type { Ctx } from "./shared";

type CaptureBlockData = Extract<PageBlock, { kind: "capture" }>;

export function CaptureBlock({
  block,
  ctx,
  headingId,
  white,
  first = false,
}: {
  block: CaptureBlockData;
  ctx: Ctx;
  headingId: string;
  white: boolean;
  first?: boolean;
}) {
  const inner = (
    <div
      className={`mk-v7-split${block.flip ? " mk-v7-split-flip" : ""}`}
      data-reveal={first ? undefined : ""}
    >
      <div className="mk-v7-split-copy">
        {block.eyebrow ? (
          <p className="mk-eyebrow mk-bidi mb-3 text-[var(--mk-blue-ink)]">{block.eyebrow}</p>
        ) : null}
        {first ? (
          <h1 id={headingId} className="mk-page-hero-title mk-bidi text-[var(--text)]">
            {block.title}
          </h1>
        ) : (
          <h2 id={headingId} className="mk-h2 mk-bidi text-[var(--text)]">
            {block.title}
          </h2>
        )}
        <p className="mk-lead mk-page-dir mt-4 text-[var(--text-muted)]">
          {block.body}
        </p>
        {block.cta || block.secondaryCta ? (
          <div className="mk-cta-row mk-cta-row-sm">
            {block.cta ? (
              <Link
                href={localeHref(ctx.locale, block.cta.href)}
                prefetch={false}
                className="mk-btn mk-solid"
              >
                <span className="mk-bidi">{block.cta.label}</span>
              </Link>
            ) : null}
            {block.secondaryCta ? (
              <Link
                href={localeHref(ctx.locale, block.secondaryCta.href)}
                prefetch={false}
                className="mk-btn mk-outline"
              >
                <span className="mk-bidi">{block.secondaryCta.label}</span>
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="mk-v7-split-media">
        <CaptureFrame
          captureId={block.captureId}
          label={block.alt ?? block.title}
          locale={ctx.locale}
          hero={first}
        />
      </div>
    </div>
  );

  if (first) {
    return (
      <section
        id={block.id}
        aria-labelledby={headingId}
        className="mk-container pb-[clamp(3rem,6vw,4.5rem)] pt-6 sm:pt-10"
      >
        {inner}
      </section>
    );
  }

  return (
    <Section id={block.id} labelledBy={headingId} white={white}>
      {inner}
    </Section>
  );
}

import { Words, Section, SectionHead } from "@/components/ui";
import type { PageBlock } from "@/content/pages/types";
import { T, Note } from "./shared";

/* ── steps ────────────────────────────────────────────────────────────────── */

export function StepsBlock({
  block,
  headingId,
  white,
}: {
  block: Extract<PageBlock, { kind: "steps" }>;
  headingId: string;
  white: boolean;
}) {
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

      {/* The homepage's feature row: columns under a hairline, a muted
          number instead of a circle and a rail (9 Dec 2026). */}
      <ol className={`${block.title ? "mt-10" : ""} mk-wipe-seq mk-page-steps`}>
        {block.items.map((item, i) => (
          <li key={i} className="mk-page-step">
            <span aria-hidden="true" className="mk-page-step-num">
              {String(i + 1).padStart(2, "0")}
            </span>
            {/* A step with no title is its own headline, so it is set as one. */}
            {item.title ? <p className="mk-hs-card-title mk-bidi">{item.title}</p> : null}
            <p className={`mk-bidi ${item.title ? "mk-hs-card-body" : "mk-hs-card-title"}`}>{item.body}</p>
          </li>
        ))}
      </ol>

      {block.note ? <Note className="mk-rise mt-7">{block.note}</Note> : null}
    </Section>
  );
}

import type { PageBlock } from "@/content/pages/types";
import type { Locale } from "@/lib/i18n/locales";
import { Button, Section } from "@/components/ui";

export function WorkflowBlock({
  block,
  headingId,
  white,
  locale,
}: {
  locale: Locale;
  block: Extract<PageBlock, { kind: "workflow" }>;
  headingId: string;
  white: boolean;
}) {
  return (
    <Section id={block.id} labelledBy={headingId} white={white}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id={headingId} className="mk-h2 mk-bidi">
            {block.title}
          </h2>
          <ol className="mk-seq mt-8">
            {block.steps.map((step, i) => (
              <li key={step} className="relative flex items-start gap-4 pb-6 last:pb-0">
                {i < block.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute start-4 bottom-0 top-8 w-px bg-[var(--hairline-strong)]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-sm font-medium text-[var(--accent-text)]"
                >
                  {i + 1}
                </span>
                <span className="mk-body mk-page-dir">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mk-hs-card p-6 sm:p-9">
          <h3 className="mk-h3 mk-bidi">{block.audienceTitle}</h3>
          <dl className="mt-3 divide-y divide-[var(--hairline)]">
            {block.audience.map(({ role, body }) => (
              <div key={role} className="py-4 last:pb-0">
                <dt className="mk-hs-card-title">{role}</dt>
                <dd className="mk-hs-card-body">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {block.plan && (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--hairline)] pt-8">
          <div className="max-w-2xl">
            <h3 className="mk-h3">{block.plan.title}</h3>
            <p className="mk-body mk-page-dir mt-3 text-[var(--text-muted)]">{block.plan.body}</p>
          </div>
          <Button cta={block.plan.cta} locale={locale} variant="outline" />
        </div>
      )}
    </Section>
  );
}

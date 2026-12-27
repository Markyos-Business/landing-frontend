import s from "./StoryDiscover.module.css";
import { Button } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import { FeatureRow, StoryEyebrow, StoryLead } from "./parts";

export function StoryDiscover({
  copy,
  locale,
}: {
  copy: HomeCopy["discover"];
  locale: Locale;
}) {
  return (
    <section className="mk-hs-section">
      <div className="mk-container">
        <div className="max-w-[44rem]">
          <StoryEyebrow tone="violet">{copy.eyebrow}</StoryEyebrow>
          <h2 className="mk-h2 mk-hs-title mt-4 text-[var(--text)] mk-bidi">
            {copy.title}
          </h2>
          <StoryLead
            strong={copy.lineStrong}
            rest={copy.line}
            className="mt-5"
          />
          <Button
            className="mt-5"
            cta={copy.workflowCard.link}
            locale={locale}
            variant="solid"
          />
        </div>

        <div className="mk-hs-timeline-wrap" aria-hidden="true">
          <div className="mk-hs-timeline">
            <ol className="mk-hs-weeks">
              {copy.timeline.weeks.map((week) => (
                <li key={week}>{week}</li>
              ))}
            </ol>

            <div className="mk-hs-bars">
              {copy.timeline.bars.map((bar, i) => (
                <span key={bar} className="mk-hs-bar" data-bar={i + 1}>
                  {bar}
                </span>
              ))}
              <span className="mk-hs-today" />
            </div>
          </div>
        </div>

        <div className={s.panels}>
          <article>
            <div className={s.preview}>
              <ul className={s.projects}>
                {copy.workflowCard.projects.map(([name, status], i) => (
                  <li key={name}>
                    <b>{name}</b>
                    <span>{status}</span>
                    <div aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((step) => (
                        <i key={step} data-done={step <= i + 1} />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mk-hs-card-title mk-bidi">
                {copy.workflowCard.title}
              </h3>
              <p className="mk-hs-card-body mk-page-dir">
                {copy.workflowCard.body}
              </p>
            </div>
            <div className={s.actions}>
              <Button
                cta={copy.link}
                locale={locale}
                variant="outline"
                size="sm"
              />
              <Button
                cta={copy.secondaryLink}
                locale={locale}
                variant="outline"
                size="sm"
              />
            </div>
          </article>
          <article>
            <div className={s.preview}>
              <div className="mk-hs-inset mk-hs-cells">
                {copy.bilingualCard.cells.map((cell) => (
                  <div key={cell.label} className="contents">
                    <div className="mk-hs-cell" dir="rtl" lang="ar">
                      <span>{cell.label}</span>
                      <b>{cell.value}</b>
                    </div>
                    <div className="mk-hs-cell" dir="ltr" lang="en">
                      <span>{cell.latin}</span>
                      <b>{cell.latinValue}</b>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mk-hs-card-title mk-bidi">
                {copy.bilingualCard.title}
              </h3>
              <p className="mk-hs-card-body mk-page-dir">
                {copy.bilingualCard.body}
              </p>
            </div>
            <div className={s.actions}>
              <Button
                cta={copy.bilingualCard.link}
                locale={locale}
                variant="outline"
                size="sm"
              />
            </div>
          </article>
        </div>

        <FeatureRow items={copy.features} />
      </div>
    </section>
  );
}

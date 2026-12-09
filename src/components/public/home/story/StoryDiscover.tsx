import type { HomeCopy } from "@/content/home";
import { FeatureRow, StoryEyebrow, StoryLead } from "./parts";

/*
 * 3. Discover and think.
 *
 * The picture is the first weeks of a project as a timeline seen at an
 * angle: the form, then the analysis, then the strategy, with today's line
 * running through the strategy bar. Under it, the two things those weeks
 * produce: the analysis report and the strategy hub, each with a glimpse of
 * what is inside.
 */

export function StoryDiscover({ copy }: { copy: HomeCopy["discover"] }) {
  return (
    <section className="mk-hs-section" data-reveal>
      <div className="mk-container">
        <div className="max-w-[44rem]">
          <StoryEyebrow tone="violet">{copy.eyebrow}</StoryEyebrow>
          <h2 className="mk-h2 mk-hs-title mt-4 text-[var(--text)] mk-bidi">{copy.title}</h2>
          <StoryLead strong={copy.lineStrong} rest={copy.line} className="mt-5" />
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

        <div className="mk-hs-pair">
          <article className="mk-hs-card mk-spot mk-hs-pair-card">
            <h3 className="mk-hs-card-title mk-bidi">{copy.report.title}</h3>
            <p className="mk-hs-card-body mk-page-dir">{copy.report.body}</p>
            <ul className="mk-hs-inset mk-hs-report" aria-hidden="true">
              {copy.report.items.map((item) => (
                <li key={item}>
                  <span className="mk-bidi">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="mk-hs-card mk-spot mk-hs-pair-card">
            <h3 className="mk-hs-card-title mk-bidi">{copy.strategy.title}</h3>
            <p className="mk-hs-card-body mk-page-dir">{copy.strategy.body}</p>
            <div className="mk-hs-inset mk-hs-cells" aria-hidden="true">
              {copy.strategy.cells.map((cell) => (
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
          </article>
        </div>

        <FeatureRow items={copy.features} />
      </div>
    </section>
  );
}

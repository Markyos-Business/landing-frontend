import type { HomeCopy } from "@/content/home";
import { FeatureRow, StoryEyebrow, StoryLead } from "./parts";

/*
 * 4. Build and deliver.
 *
 * The picture is the Nakhla guideline site, handed off: its address, its
 * four colours and its sections, on a sheet lying at an angle with two more
 * pages of the guide under it. The four swatches are the client's palette,
 * shown as content, and live as tokens in tailwind/components/home-story.js.
 */

export function StoryBuild({ copy }: { copy: HomeCopy["build"] }) {
  return (
    <section className="mk-hs-section" data-reveal>
      <div className="mk-container">
        <div className="max-w-[44rem]">
          <StoryEyebrow tone="green">{copy.eyebrow}</StoryEyebrow>
          <h2 className="mk-h2 mk-hs-title mt-4 text-[var(--text)] mk-bidi">{copy.title}</h2>
          <StoryLead strong={copy.lineStrong} rest={copy.line} className="mt-5" />
        </div>

        <div className="mk-hs-guide-wrap" aria-hidden="true">
          <div className="mk-hs-guide">
            <span className="mk-hs-guide-sheet mk-hs-guide-sheet-3" />
            <span className="mk-hs-guide-sheet mk-hs-guide-sheet-2" />
            <div className="mk-hs-guide-sheet mk-hs-guide-front">
              <p className="mk-hs-guide-domain" dir="ltr">
                {copy.guide.domain}
              </p>
              <div className="mk-hs-guide-swatches">
                <span data-swatch="1" />
                <span data-swatch="2" />
                <span data-swatch="3" />
                <span data-swatch="4" />
              </div>
              <p className="mk-hs-guide-tabs">{copy.guide.tabs.join("  ·  ")}</p>
              <span className="mk-hs-guide-badge">{copy.guide.badge}</span>
            </div>
          </div>
        </div>

        <FeatureRow items={copy.features} />
      </div>
    </section>
  );
}

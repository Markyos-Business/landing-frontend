import { HomeIdentity } from "./HomeIdentity";
import art from "./HomeIdentity.module.css";
import { Button } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import { FeatureRow, StoryEyebrow, StoryLead } from "./parts";

/*
 * 4. Build and deliver.
 *
 * The picture is the Nakhla guideline site, handed off: its address, its
 * logo, two of its colours and its sections, on a sheet lying at an angle
 * with two more pages of the guide under it, and beside it the asset library
 * card where that logo is replaced. The colours are the client's palette,
 * shown as content, and live in tailwind/components/home-story.js.
 */

export function StoryBuild({
  copy,
  locale,
}: {
  locale: Locale;
  copy: HomeCopy["build"];
}) {
  const a = copy.guide.asset;
  return (
    <>
      <section className="mk-hs-section" aria-labelledby="identity-heading">
        <div className="mk-container">
          <div className={art.showcase} data-preview>
            <div>
              <h2 className="mk-h2 mk-hs-title mk-bidi" id="identity-heading">
                {copy.identity.title}
              </h2>
              <StoryLead rest={copy.identity.body} className="mt-4" />
              <Button
                className="mt-6"
                cta={copy.identity.link}
                locale={locale}
                variant="outline"
              />
            </div>
            <HomeIdentity locale={locale} />
          </div>
        </div>
      </section>
      <section className="mk-hs-section">
        <div className="mk-container">
          <div className="max-w-[44rem]">
            <StoryEyebrow tone="green">{copy.eyebrow}</StoryEyebrow>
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
              cta={copy.link}
              locale={locale}
              variant="solid"
            />
          </div>

          {/* The asset-update loop (19 Dec 2026): the primary logo is replaced
            in the library, and the guide's logo, which references that file
            rather than holding a copy, follows a beat later. Then both return
            to the first logo and it starts again. Under reduced motion it
            rests on the updated state. Pure CSS: see "Asset update" in
            tailwind/components/home-story.js. */}
          <div
            className="mk-hs-guide-wrap mk-hs-asset-scene"
            aria-hidden="true"
          >
            <div className="mk-hs-asset-card">
              <p className="mk-hs-asset-library">{a.library}</p>
              <div className="mk-hs-asset-tile">
                <b data-logo="old">{copy.guide.brand}</b>
                <b data-logo="new">{copy.guide.brand}</b>
              </div>
              <div className="mk-hs-asset-meta">
                <p>{a.name}</p>
                <i className="mk-hs-asset-action">{a.action}</i>
              </div>
            </div>
            <div className="mk-hs-asset-link">
              <i />
            </div>
            <div className="mk-hs-guide-stage">
              <div className="mk-hs-guide">
                <span className="mk-hs-guide-sheet mk-hs-guide-sheet-3" />
                <span className="mk-hs-guide-sheet mk-hs-guide-sheet-2" />
                <div className="mk-hs-guide-sheet mk-hs-guide-front">
                  <p className="mk-hs-guide-domain" dir="ltr">
                    {copy.guide.domain}
                  </p>
                  <div className="mk-hs-guide-swatches">
                    <div className="mk-hs-guide-logo">
                      <b data-logo="old">{copy.guide.brand}</b>
                      <b data-logo="new">{copy.guide.brand}</b>
                      <em className="mk-hs-guide-updated">{a.updated}</em>
                    </div>
                    <span data-swatch="1" />
                    <span data-swatch="2" />
                  </div>
                  <p className="mk-hs-guide-tabs">
                    {copy.guide.tabs.join("  ·  ")}
                  </p>
                  <span className="mk-hs-guide-badge">{copy.guide.badge}</span>
                </div>
              </div>
            </div>
          </div>

          <FeatureRow items={copy.features} />
        </div>
      </section>
    </>
  );
}

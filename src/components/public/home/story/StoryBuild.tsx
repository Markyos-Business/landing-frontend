import { HomeIdentity } from "./HomeIdentity";
import art from "./HomeIdentity.module.css";
import { Button } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import { FeatureRow, StoryEyebrow, StoryLead } from "./parts";
import { AssetSwap } from "./AssetSwap";

export function StoryBuild({
  copy,
  locale,
}: {
  locale: Locale;
  copy: HomeCopy["build"];
}) {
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
      <section className="mk-hs-section" aria-labelledby="asset-heading">
        <div className="mk-container">
          <div className="max-w-[44rem]">
            <StoryEyebrow tone="green">{copy.eyebrow}</StoryEyebrow>
            <h2 id="asset-heading" className="mk-h2 mk-hs-title mt-4 text-[var(--text)] mk-bidi">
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

          <AssetSwap guide={copy.guide} locale={locale} />

          <FeatureRow items={copy.features} />
        </div>
      </section>
    </>
  );
}

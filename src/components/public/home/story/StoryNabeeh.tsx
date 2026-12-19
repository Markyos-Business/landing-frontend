import { NabeehPreview } from "./NabeehPreview";
import { Button, Icon } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import { StoryEyebrow, StoryLead } from "./parts";

/*
 * 3. Nabeeh, straight after the problem (pre-launch pass, 19 Dec 2026): the
 * demo is the clearest answer to "why does every team describe the brand
 * differently", so it comes before the workflow and the assets.
 *
 * `id="nabeeh"` is the hero's "See Nabeeh in action" target. The note under
 * the lead is the former third problem card: the person approves, not Nabeeh.
 * The MCP half moved to its own section (StoryMcp) after the assets.
 */

export function StoryNabeeh({ copy, locale }: { copy: HomeCopy["nabeeh"]; locale: Locale }) {
  return (
    <section id="nabeeh" className="mk-hs-section" aria-labelledby="nabeeh-heading">
      <div className="mk-container">
        <NabeehPreview locale={locale} copy={copy}>
          <StoryEyebrow tone="blue">{copy.eyebrow}</StoryEyebrow>
          <h2 id="nabeeh-heading" className="mk-h2 mk-hs-title mt-4 text-[var(--text)] mk-bidi">{copy.title}</h2>
          <StoryLead strong={copy.lineStrong} className="mt-5" />
          <p className="mk-hs-control mk-page-dir">
            <Icon name="check" size={16} />
            <span>
              <strong>{copy.control.title}</strong> {copy.control.body}
            </span>
          </p>
          <Button className="mt-5" cta={copy.link} locale={locale} variant="solid" />
        </NabeehPreview>
      </div>
    </section>
  );
}

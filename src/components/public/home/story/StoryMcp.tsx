import { BrandConnections } from "./BrandScenes";
import { Button } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import { StoryEyebrow } from "./parts";
import css from "./NabeehPreview.module.css";

/*
 * 6. MCP, after the assets: once the visitor has seen the brand that Markyos
 * holds, this shows the same brand reaching the AI tools they already use.
 * It was the second half of StoryNabeeh until 19 Dec 2026; the markup and
 * the diagram are unchanged, only the section around them is new.
 */

export function StoryMcp({ copy, locale }: { copy: HomeCopy["nabeeh"]["mcpCard"]; locale: Locale }) {
  return (
    <section className="mk-hs-section" aria-labelledby="mcp-heading">
      <div className="mk-container">
        <article data-preview className={`${css.integration} ${css.integrationAlone}`}>
          <div>
            <StoryEyebrow tone="blue">MCP</StoryEyebrow>
            <h2 id="mcp-heading" className="mk-h2 mk-hs-title mt-4 mk-bidi">{copy.title}</h2>
            <p className="mk-hs-lead mk-page-dir mt-5">{copy.body}</p>
            <Button className="mt-5" cta={copy.link} locale={locale} variant="outline" />
          </div>
          <div data-preview-panel className="mk-hs-card mk-spot mk-hs-pair-card"><BrandConnections locale={locale} /></div>
        </article>
      </div>
    </section>
  );
}

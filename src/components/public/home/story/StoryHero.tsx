import { Button, Icon, Words, wordCount } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import { HeroShader } from "./HeroShader";

/*
 * 1. The hero: the line, two ways in, and the platform itself, tilted away
 * from the reader like a desk seen from the doorway.
 *
 * The picture is the product's own layout, drawn with the site's tokens: the
 * studio sidebar, the Nakhla project's stages, and the strategy page open on
 * positioning with Nabeeh's question under it. It carries the page's `dir`,
 * because the product is bilingual and shows each reader their own edition.
 */

export function StoryHero({ copy, locale }: { copy: HomeCopy["hero"]; locale: Locale }) {
  const m = copy.mock;
  // Break after the first comma so each clause stays on its own line(s):
  // "من أول فكرة إلى كل رسالة، / نبيه يعرف علامتك." rather than splitting
  // the first clause across lines. A title with no comma is one run.
  const cut = copy.title.search(/[،,]\s/);
  const head = cut < 0 ? copy.title : copy.title.slice(0, cut + 1);
  const tail = cut < 0 ? "" : copy.title.slice(cut + 2);
  return (
    <section className="mk-hs-hero" aria-labelledby="hero-heading">
      {/* The glow is what shows when WebGL does not: the shader covers it
          once its first frame has drawn. */}
      <div className="mk-hs-hero-glow" aria-hidden="true" />
      <HeroShader className="mk-hs-hero-shader" />
      <div className="mk-container relative z-[1]">
        <div className="mk-seq-load max-w-[54rem]">
          <h1 id="hero-heading" className="mk-display mk-hs-hero-title text-[var(--text)] mk-bidi">
            <Words load>{head}</Words>
            {tail ? (
              <>
                {" "}
                <br />
                <Words load offset={wordCount(head)}>{tail}</Words>
              </>
            ) : null}
          </h1>
          <p className="mk-hs-hero-line mk-page-dir">{copy.line}</p>
          <div className="mk-cta-row">
            <Button cta={copy.primary} locale={locale} variant="solid" />
            <Button cta={copy.secondary} locale={locale} variant="outline" />
          </div>
          {/* Secondary to the buttons: the trial terms, then a plain link down
              to the demo. A hash link, so it stays an <a>: the page's own
              smooth scroll (and its reduced-motion opt-out) does the rest. */}
          <div className="mk-hs-hero-after mk-page-dir">
            <p className="mk-hs-hero-note">{copy.reassurance}</p>
            <a className="mk-hs-hero-demo" href={copy.demoLink.href}>
              <span>{copy.demoLink.label}</span>
              <Icon name="arrowDown" size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="mk-hs-hero-stage" aria-hidden="true">
        <div className="mk-hs-app" dir={locale === "ar" ? "rtl" : "ltr"}>
          <aside className="mk-hs-app-side">
            <p className="mk-hs-app-studio">
              <span className="mk-hs-app-avatar" />
              {m.studio}
            </p>
            <ul className="mk-hs-app-nav">
              {m.nav.map((item, i) => (
                <li key={item} data-active={i === 0}>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mk-hs-app-label">{m.brandsLabel}</p>
            <ul className="mk-hs-app-nav">
              {m.brands.map((brand) => (
                <li key={brand}>{brand}</li>
              ))}
            </ul>
          </aside>

          <div className="mk-hs-app-stages">
            <p className="mk-hs-app-label">{m.stagesLabel}</p>
            <ul>
              {m.stages.map((stage) => (
                <li key={stage.name} data-state={stage.state}>
                  <span className="mk-hs-app-ring" />
                  <span className="mk-hs-app-stage-name">{stage.name}</span>
                  <span className="mk-hs-app-stage-state">
                    {stage.state === "done" ? m.doneLabel : stage.state === "now" ? m.nowLabel : ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mk-hs-app-panel">
            <p className="mk-hs-app-panel-title">{m.panelTitle}</p>
            <p className="mk-hs-app-panel-body">{m.panelBody}</p>
            <div className="mk-hs-app-nabeeh">
              <p>
                <b>{m.nabeehLabel}</b> {m.suggestion}
              </p>
            </div>
            <div className="mk-hs-app-actions">
              <span>{m.actions[0]}</span>
              <span>{m.actions[1]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

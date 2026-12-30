import { Button, Icon, NabeehDome, Words, wordCount } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import { HeroShader } from "./HeroShader";
import layers from "./IdentityLayers.module.css";

export function StoryHero({
  copy,
  locale,
}: {
  copy: HomeCopy["hero"];
  locale: Locale;
}) {
  const m = copy.mock;
  const cut = copy.title.search(/[،,]\s/);
  const head = cut < 0 ? copy.title : copy.title.slice(0, cut + 1);
  const tail = cut < 0 ? "" : copy.title.slice(cut + 2);
  return (
    <section className="mk-hs-hero" aria-labelledby="hero-heading">
      {/* The glow is what shows when WebGL does not: the shader covers it
          once its first frame has drawn. */}
      <div className="mk-hs-hero-glow" aria-hidden="true" />
      <HeroShader className="mk-hs-hero-shader" />
      <div className={`mk-container relative z-[1] ${layers.hero}`}>
        <div className="mk-seq-load max-w-[54rem]">
          <h1
            id="hero-heading"
            className="mk-display mk-hs-hero-title text-[var(--text)] mk-bidi"
          >
            <Words load>{head}</Words>
            {tail ? (
              <>
                {" "}
                <br />
                <Words load offset={wordCount(head)}>
                  {tail}
                </Words>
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
            </a>
          </div>
        </div>
        <div className={layers.artwork} aria-hidden="true">
          <div className={layers.stack}>
            <div className={layers.palette} />
            <div className={layers.print} />
            <div className={layers.glass} />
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
                  <Icon
                    name={
                      (["grid", "book", "commentDots", "folderOpen"] as const)[
                        i
                      ]
                    }
                    size={16}
                  />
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
                    {stage.state === "done"
                      ? m.doneLabel
                      : stage.state === "now"
                        ? m.nowLabel
                        : ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mk-hs-app-panel">
            <p className="mk-hs-app-panel-title">{m.panelTitle}</p>
            <p className="mk-hs-app-panel-body">{m.panelBody}</p>
            <div className="mk-hs-app-nabeeh">
              <NabeehDome locale={locale} size={32} />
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

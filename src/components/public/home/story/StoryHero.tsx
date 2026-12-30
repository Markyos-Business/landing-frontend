import { Button, Icon } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import { HomeLines } from "./HomeLines";
import { PositioningDemo } from "./PositioningDemo";
import css from "./IdentityLayers.module.css";

export function StoryHero({ copy, locale }: { copy: HomeCopy["hero"]; locale: Locale }) {
  const m = copy.mock;
  const cut = copy.title.search(/[،,]\s/);
  return (
    <section aria-labelledby="hero-heading">
      <div className={css.hero}>
        <div className={css.wrap}>
          <div>
            <h1 id="hero-heading">
              {cut < 0 ? copy.title : <>{copy.title.slice(0, cut + 1)} <br />{copy.title.slice(cut + 2)}</>}
            </h1>
            <p>{copy.line}</p>
            <div className={css.actions}>
              <Button cta={copy.primary} locale={locale} variant="solid" />
              <Button cta={copy.secondary} locale={locale} variant="outline" />
            </div>
            <div className={css.note}>
              {copy.reassurance}
              <a className="mk-text-action" href={copy.demoLink.href}>{copy.demoLink.label}</a>
            </div>
          </div>
        </div>
        <HomeLines variant="home" />
      </div>
      <div className={css.demo} data-preview-panel>
        <div>
          <strong className={css.owner}><span>{m.studio.split(" ").at(-1)?.[0]}</span>{m.studio}</strong>
          <ul>{m.nav.map(item => <li key={item}>{item}</li>)}</ul>
          <small>{m.brandsLabel}</small>
          <ul>{m.brands.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <small>{m.stagesLabel}</small>
          <ol>
            {m.stages.map(stage => (
              <li key={stage.name} data-state={stage.state}>
                <span>{stage.state === "done" && <Icon name="check" size={14} />}</span>
                {stage.name}
                <small>{stage.state === "done" ? m.doneLabel : stage.state === "now" ? m.nowLabel : ""}</small>
              </li>
            ))}
          </ol>
        </div>
        <PositioningDemo mock={m} locale={locale} />
      </div>
    </section>
  );
}

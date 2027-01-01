import Image from "next/image";
import css from "./IdentityLayers.module.css";
import { Button, Icon } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";

export function StoryFounder({ copy }: { copy: HomeCopy["founder"] }) {
  return (
    <section className="mk-hs-section">
      <div className={css.founder}>
        <blockquote>
          <h2 className="mk-h3 mk-bidi text-[var(--text)]">{copy.title}</h2>
          <p className="mk-lead mk-page-dir mt-4 text-[var(--text-secondary)]">{copy.body}</p>
          <footer className="mk-bidi mt-6 text-[length:var(--fs-ui)] font-medium">
            {copy.author}
          </footer>
        </blockquote>
        <div className={css.echo} aria-hidden="true">
          <Image unoptimized src="/brand/patterns/markyos-pattern-echo-founder.svg" width={1920} height={1080} alt="" />
        </div>
      </div>
    </section>
  );
}

export function StoryFaq({ copy }: { copy: HomeCopy["faq"] }) {
  return (
    <section id="faq" className="mk-hs-section">
      <div className="mk-container mk-hs-faq">
        <h2 className="mk-h2 mk-hs-title text-[var(--text)] mk-bidi">{copy.title}</h2>
        <div className="mk-hs-faq-list">
          {copy.items.map((item) => (
            <details key={item.q} className="group mk-hs-faq-item">
              <summary className="mk-faq-summary mk-page-dir">
                <span>{item.q}</span>
                <Icon name="plus" size={15} className="mk-hs-faq-icon" />
              </summary>
              <p className="mk-page-dir">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StoryFinal({ copy, locale }: { copy: HomeCopy["final"]; locale: Locale }) {
  return (
    <section className="mk-hs-final" aria-labelledby="final-cta-heading" data-story-final>
      <div className="mk-container relative z-[1] flex flex-wrap items-center justify-between gap-6">
        <h2 id="final-cta-heading" className="mk-h2 mk-hs-final-title text-[var(--text)] mk-bidi">
          {copy.title}
        </h2>
        <div className="mk-cta-buttons">
          <Button cta={copy.primary} locale={locale} variant="solid" />
          <Button cta={copy.secondary} locale={locale} variant="outline" />
        </div>
      </div>
    </section>
  );
}

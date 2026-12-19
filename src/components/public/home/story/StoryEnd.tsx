import { Button, Icon } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";

/*
 * 7. Founder note, 8. Frequently asked questions, then 9. the last call.
 *
 * The questions sit before the last call so the page still ends on its
 * sharpest line. Native <details>, so each answer opens without script.
 */

export function StoryFounder({ copy }: { copy: HomeCopy["founder"] }) {
  return (
    <section className="mk-hs-section">
      <div className="mk-container">
        <blockquote className="mk-v7-founder mk-spot">
          <h2 className="mk-h3 mk-bidi text-[var(--text)]">{copy.title}</h2>
          <p className="mk-lead mk-page-dir mt-4 text-[var(--text-secondary)]">{copy.body}</p>
          <footer className="mk-bidi mt-6 text-[length:var(--fs-ui)] font-medium text-[var(--mk-blue-ink)]">
            {copy.author}
          </footer>
        </blockquote>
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
      <div className="mk-hs-final-glow" aria-hidden="true" />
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

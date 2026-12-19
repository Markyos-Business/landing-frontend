import { Button, Icon } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";

function Journey() {
  return (
    <div className="mk-hs-journey">
      <span className="mk-hs-journey-track" />
      <span className="mk-hs-journey-fill" />
      <span className="mk-hs-journey-node mk-hs-journey-end" data-at="start">
        <Icon name="form" size={16} />
      </span>
      <span className="mk-hs-journey-node" data-at="1" />
      <span className="mk-hs-journey-node" data-at="2" />
      <span className="mk-hs-journey-node mk-hs-journey-end" data-at="end">
        <Icon name="check" size={16} />
      </span>
    </div>
  );
}

function Langs() {
  return (
    <div className="mk-hs-langs">
      <div className="mk-hs-lang" dir="rtl" lang="ar">
        <b>ع</b>
        <i />
        <i />
        <i data-short="true" />
      </div>
      <div className="mk-hs-lang" dir="ltr" lang="en">
        <b>En</b>
        <i />
        <i />
        <i data-short="true" />
      </div>
    </div>
  );
}

export function StoryWho({ copy, locale }: { copy: HomeCopy["who"]; locale: Locale }) {
  // Two audiences, one picture each. The third card, "you decide", now sits
  // beside the Nabeeh demo it describes (StoryNabeeh).
  const pictures = [<Journey key="journey" />, <Langs key="langs" />];

  return (
    <section className="mk-hs-section">
      <div className="mk-container">
        <div className="mk-hs-split">
          <h2 className="mk-h2 mk-hs-title text-[var(--text)] mk-bidi">{copy.title}</h2>
          <div className="mk-hs-split-aside">
            <p className="mk-hs-aside-line mk-page-dir">{copy.line}</p>
          </div>
        </div>

        <ul className="mk-hs-who-grid">
          {copy.cards.map((card, i) => (
            <li key={card.title} className="mk-hs-card mk-spot mk-hs-who-card">
              <div className="mk-hs-who-picture" aria-hidden="true">
                {pictures[i]}
              </div>
              <h3 className="mk-hs-who-line mk-bidi">{card.title}</h3>
              <p className="mk-hs-card-body mk-page-dir">{card.body}</p>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                <Button cta={card.primary} locale={locale} variant="solid" size="sm" />
                {card.secondary ? <Button cta={card.secondary} locale={locale} variant="outline" size="sm" /> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

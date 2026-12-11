import { Button, Icon, NabeehCharacter } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";

/*
 * 2. Who it's for: the heading and its line side by side, then three cards,
 * each a small picture over one sentence.
 *
 * The pictures are boxes, not drawings (10 Dec 2026, redrawn):
 *
 *   - Two languages as two pages side by side, each set in its own
 *     direction: the Arabic page's lines hang from the right, the English
 *     page's from the left. They used to be stacked plates with «ع» and «En»
 *     printed on the same plate, which read as the two scripts colliding.
 *   - The road from the first question to the handoff as a straight track in
 *     the reading direction: the questionnaire at the start, two stages, and
 *     the delivered brand lit blue at the end. It used to be a rising chart,
 *     which said "growth", not "a journey".
 *   - Nabeeh himself.
 */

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
  const pictures = [
    <Langs key="langs" />,
    <Journey key="journey" />,
    <div key="nabeeh" className="mk-hs-who-nabeeh">
      <NabeehCharacter size={92} mood="attentive" />
    </div>,
  ];
  return (
    <section className="mk-hs-section" data-reveal>
      <div className="mk-container">
        <div className="mk-hs-split">
          <h2 className="mk-h2 mk-hs-title text-[var(--text)] mk-bidi">{copy.title}</h2>
          <div className="mk-hs-split-aside">
            <p className="mk-hs-aside-line mk-page-dir">{copy.line}</p>
            <div className="mk-cta-row mk-cta-row-sm">
              <Button cta={copy.link} locale={locale} variant="outline" />
            </div>
          </div>
        </div>

        <ul className="mk-hs-who-grid">
          {copy.cards.map((line, i) => (
            <li key={line} className="mk-hs-card mk-spot mk-hs-who-card">
              <div className="mk-hs-who-picture" aria-hidden="true">
                {pictures[i]}
              </div>
              <p className="mk-hs-who-line mk-bidi">{line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

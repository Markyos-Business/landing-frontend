import Image from "next/image";
import css from "./IdentityLayers.module.css";
import { Button } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";

const sequences = [
  ["strategy", "approved", "hand-over"],
  ["assets", "hub", "team"],
];

export function StoryWho({ copy, locale }: { copy: HomeCopy["who"]; locale: Locale }) {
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
                <div className={css.sequence}>
                  {sequences[i].map(icon => (
                    <Image key={icon} unoptimized alt="" width={32} height={32}
                      src={`/brand/icons/markyos-icon-${icon}-ink-v1.svg`} />
                  ))}
                </div>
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

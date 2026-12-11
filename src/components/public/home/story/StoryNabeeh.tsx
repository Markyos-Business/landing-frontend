import Link from "next/link";
import { NabeehDome } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { StoryEyebrow, StoryLead } from "./parts";

/*
 * 5. Nabeeh.
 *
 * Where it works, as one list in a window. The first row is lit at rest; the
 * light, and Nabeeh with it, moves to whichever row the pointer or the
 * keyboard is on. That is all CSS (`:has` in home-story.js), so the list is
 * six plain links to six feature pages with no script.
 */

export function StoryNabeeh({ copy, locale }: { copy: HomeCopy["nabeeh"]; locale: Locale }) {
  return (
    <section className="mk-hs-section" data-reveal>
      <div className="mk-container">
        <div className="max-w-[44rem]">
          <StoryEyebrow tone="blue">{copy.eyebrow}</StoryEyebrow>
          <h2 className="mk-h2 mk-hs-title mt-4 text-[var(--text)] mk-bidi">{copy.title}</h2>
          <StoryLead strong={copy.lineStrong} rest={copy.line} className="mt-5" />
        </div>

        <div className="mk-hs-works">
          <p className="mk-hs-works-label mk-bidi">{copy.listLabel}</p>
          <ul className="mk-hs-works-list">
            {copy.rows.map((row, i) => (
              <li key={row.name}>
                <Link href={localeHref(locale, row.href)} className="mk-hs-works-row" data-first={i === 0}>
                  <span className="mk-hs-works-mark" aria-hidden="true">
                    <NabeehDome size={20} />
                  </span>
                  <span className="mk-hs-works-name mk-bidi">{row.name}</span>
                  {row.companies ? <span className="mk-hs-works-tag mk-bidi">{copy.companiesTag}</span> : null}
                  <span className="mk-hs-works-does mk-bidi">{row.does}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mk-hs-pair">
          {copy.cards.map((card) => (
            <article key={card.title} className="mk-hs-card mk-spot mk-hs-pair-card">
              <h3 className="mk-hs-card-title mk-bidi">{card.title}</h3>
              <p className="mk-hs-card-body mk-page-dir">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

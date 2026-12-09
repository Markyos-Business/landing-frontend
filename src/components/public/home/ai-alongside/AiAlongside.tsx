import type { Locale } from "@/lib/i18n/locales";
import type { AiAlongsideCopy, SiteCopy } from "@/content/types";
import { Chip, NabeehDome } from "@/components/ui";
import { NabeehHubStage } from "@/components/public/platform/NabeehHubStage";
import { Accent, Band, BLUE_INK, Cta, Display, INK, INK_62, Pool } from "../landing";
import { NabeehDialogue } from "./NabeehDialogue";
import { Intro } from "./Intro";
import { EffectTable } from "./EffectTable";
import { Seams } from "./Seams";
import { Limits } from "./Limits";

/*
 * Nabeeh — Site Copy v5.1 §2.5, built in the v2 dark cobalt design language.
 *
 * Composition:
 *   1. Balanced 2-column hero split: Nabeeh intro beside interactive Sara's café dialogue + Dome peek
 *   2. One Nabeeh in 7 live places (the same hover hub as /platform/nabeeh)
 *   3. Three people, one Nabeeh (3-column ruled editorial strip — zero card-grid fatigue)
 *   4. Why not ChatGPT? + Clear limits + AI Connector + CTA to /platform/nabeeh
 */

export function AiAlongside({
  copy,
  chips,
  locale,
}: {
  locale: Locale;
  copy: AiAlongsideCopy;
  chips: SiteCopy["chips"];
}) {
  const hasV51 = Boolean(copy.dialogue && copy.places && copy.threePeople && copy.whyNot);

  if (!hasV51) {
    return (
      <Band id="brain" labelledBy="brain-heading">
        <div className="mk-still mk-seq" style={{ position: "relative", maxWidth: 1040, margin: "0 auto" }}>
          <Intro copy={copy} />
          {copy.effect ? <EffectTable effect={copy.effect} /> : null}
          {copy.seams?.length ? <Seams copy={copy} chips={chips} /> : null}
          {copy.limits?.length || copy.connector ? <Limits copy={copy} chips={chips} /> : null}
          <div style={{ marginBlockStart: 40 }}>
            <Cta locale={locale} href={copy.cta.href} size="sm">
              {copy.cta.label}
            </Cta>
          </div>
        </div>
      </Band>
    );
  }

  return (
    <Band id="brain" labelledBy="brain-heading">
      <Pool
        style={{
          insetInlineStart: "50%",
          top: 40,
          inlineSize: 960,
          blockSize: 540,
          transform: "translateX(calc(-50% * var(--mk-dir)))",
          background:
            "radial-gradient(50% 50% at 50% 50%,rgba(0,153,255,.09),rgba(0,153,255,0) 70%)",
        }}
      />

      <div className="mk-still mk-seq" style={{ position: "relative", maxWidth: 1080, margin: "0 auto" }}>
        {/* 1. Split Intro + Live Interactive Nabeeh Dialogue */}
        <div className="mk-still grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-12">
          <div>
            {copy.eyebrow ? (
              <p className="mk-bidi" style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 500, color: BLUE_INK }}>
                {copy.eyebrow}
              </p>
            ) : null}
            <Display id="brain-heading">
              <span className="mk-bidi">{copy.headline}</span>{" "}
              {copy.headlineAccent ? (
                <Accent>
                  <span className="mk-bidi">{copy.headlineAccent}</span>
                </Accent>
              ) : null}
            </Display>
            <div style={{ marginBlockStart: 18 }}>
              {copy.body.map((para, i) => (
                <p
                  key={para}
                  className="mk-page-dir"
                  style={{
                    margin: i ? "12px 0 0" : 0,
                    fontSize: 17,
                    lineHeight: 1.85,
                    color: i === copy.body.length - 1 ? INK : INK_62,
                    fontWeight: i === copy.body.length - 1 ? 500 : 400,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          {copy.dialogue ? <NabeehDialogue data={copy.dialogue} /> : null}
        </div>

        {/* 2. One Nabeeh, 7 places: hover one and he looks at it */}
        {copy.places ? (
          <div className="mk-still" style={{ marginBlockStart: 56 }}>
            <div className="flex flex-wrap items-center gap-3">
              <NabeehDome size={32} />
              <h3 className="mk-bidi" style={{ margin: 0, fontWeight: 500, fontSize: 20 }}>
                {copy.places.headline}
              </h3>
            </div>
            <NabeehHubStage rows={copy.places.rows} locale={locale} />
            <p
              className="mk-page-dir"
              style={{ margin: "22px 0 0", fontSize: 15.5, lineHeight: 1.75, color: INK }}
            >
              {copy.places.closing}
            </p>
          </div>
        ) : null}

        {/* 3. Three people, one Nabeeh — clean ruled editorial strip */}
        {copy.threePeople ? (
          <div style={{ marginBlockStart: 64 }}>
            <h3 className="mk-bidi" style={{ margin: 0, fontWeight: 500, fontSize: "clamp(20px,2.4vw,26px)" }}>
              {copy.threePeople.headline}
            </h3>
            <div className="mk-nabeeh-ledger mt-6">
              {copy.threePeople.cards.map((card) => (
                <article key={card.who} className="grid content-start gap-2">
                  <p className="mk-bidi m-0 text-[length:var(--fs-eyebrow)] font-medium" style={{ color: BLUE_INK }}>
                    {card.who}
                  </p>
                  <p className="mk-bidi m-0 text-[1.125rem] font-medium" style={{ color: INK }}>
                    {card.lead}
                  </p>
                  <p className="mk-page-dir m-0 text-[length:var(--fs-ui)] leading-[1.75]" style={{ color: INK_62 }}>
                    {card.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {/* 4. Why not ChatGPT? + Clear Limits + AI Connector */}
        {copy.whyNot ? (
          <div
            className="mk-still mt-14 grid gap-8 border-t border-[var(--hairline-strong)] pt-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.18fr)] lg:gap-12"
          >
            <div>
              <h3 className="mk-bidi" style={{ margin: 0, fontWeight: 500, fontSize: 22 }}>
                {copy.whyNot.headline}
              </h3>
              <p className="mk-page-dir" style={{ margin: "14px 0 0", fontSize: 18, fontWeight: 500, lineHeight: 1.65, color: INK }}>
                {copy.whyNot.closing}
              </p>
              {copy.limits?.map((line) => (
                <p key={line} className="mk-page-dir" style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.8, color: INK_62 }}>
                  {line}
                </p>
              ))}
              {copy.connector ? (
                <p className="mk-page-dir" style={{ margin: "12px 0 0", fontSize: 14.5, lineHeight: 1.75, color: INK_62 }}>
                  {copy.connector.chip ? (
                    <span className="me-2 inline-block">
                      <Chip feature={copy.connector.chip} chips={chips} />
                    </span>
                  ) : null}
                  {copy.connector.line}
                </p>
              ) : null}
              <div style={{ marginBlockStart: 26 }}>
                <Cta locale={locale} href={copy.cta.href} size="sm">
                  {copy.cta.label}
                </Cta>
              </div>
            </div>

            <ul className="m-0 grid list-none content-start p-0 border-t border-[var(--hairline-strong)]">
              {copy.whyNot.points.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-baseline gap-4 py-4 border-b border-[var(--hairline)]"
                >
                  <span className="mk-p52-index flex-none" aria-hidden="true">{`0${idx + 1}`}</span>
                  <span className="mk-page-dir" style={{ fontSize: 16, lineHeight: 1.75, color: INK }}>
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Band>
  );
}

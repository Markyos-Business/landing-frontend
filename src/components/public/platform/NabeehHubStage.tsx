"use client";

import { useState } from "react";
import { NabeehCharacter, type NabeehMood } from "@/components/ui";
import type { Locale } from "@/lib/i18n/locales";

/*
 * Interactive Hub-and-Spoke Visual for /platform/nabeeh#every-part.
 *
 * The animated Nabeeh character sits at the glowing center core surrounded by
 * the 10 platform touchpoints (5 on each flank on desktop, clean pill grid on
 * mobile). Hovering, focusing, or clicking any touchpoint turns Nabeeh's eyes
 * toward it, adapts his mood, lights the connector beam, and updates the live
 * detail panel below.
 */

export type NabeehPartRow = {
  where: string;
  forWho?: string;
  what: string;
  comingSoon?: boolean;
};

function moodForPart(index: number, comingSoon?: boolean): NabeehMood {
  if (comingSoon) return "thinking";
  if (index === 0 || index === 1) return "asking";
  if (index === 2 || index === 3 || index === 4) return "showing";
  return "attentive";
}

export function NabeehHubStage({
  rows,
  comingLabel,
  forLabel,
  locale,
}: {
  rows: NabeehPartRow[];
  comingLabel?: string;
  forLabel?: string;
  locale: Locale;
}) {
  const [active, setActive] = useState(0);
  const half = Math.ceil(rows.length / 2);
  const startSide = rows.slice(0, half);
  const endSide = rows.slice(half);
  const current = rows[active] ?? rows[0];

  // Compute subtle gaze vector pointing toward the active touchpoint node
  const isStart = active < half;
  const sideIdx = isStart ? active : active - half;
  const rtl = locale === "ar";
  const xDir = isStart ? (rtl ? 3.2 : -3.2) : rtl ? -3.2 : 3.2;
  const yDir = (sideIdx - 2) * 1.1;

  const renderNode = (row: NabeehPartRow, idx: number, side: "start" | "end") => {
    const isActive = active === idx;
    return (
      <li key={row.where}>
        <button
          type="button"
          aria-pressed={isActive}
          data-side={side}
          onMouseEnter={() => setActive(idx)}
          onFocus={() => setActive(idx)}
          onClick={() => setActive(idx)}
          className="mk-nabeeh-node mk-bidi"
        >
          <span className="mk-nabeeh-node-dot" aria-hidden="true" />
          <span className="truncate">{row.where}</span>
          {row.comingSoon ? (
            <span className="mk-nabeeh-pill ms-auto shrink-0">{comingLabel}</span>
          ) : null}
        </button>
      </li>
    );
  };

  return (
    <div className="mk-pop mt-8">
      <div className="mk-nabeeh-hub">
        <ul className="mk-nabeeh-hub-col" data-side="start">
          {startSide.map((row, i) => renderNode(row, i, "start"))}
        </ul>

        <div className="mk-nabeeh-hub-core">
          <span aria-hidden="true" className="mk-nabeeh-hub-halo" />
          <NabeehCharacter
            size={104}
            mood={moodForPart(active, current?.comingSoon)}
            gaze={{ x: xDir, y: yDir }}
          />
          <span className="mk-bidi mt-3 text-[length:var(--fs-eyebrow)] font-medium text-[var(--mk-blue-ink)]">
            {locale === "ar" ? "نبيه · مصدر واحد" : "Nabeeh · One hub"}
          </span>
        </div>

        <ul className="mk-nabeeh-hub-col" data-side="end">
          {endSide.map((row, i) => renderNode(row, i + half, "end"))}
        </ul>
      </div>

      {/* Live readout for the selected station */}
      {current ? (
        <div key={active} className="mk-nabeeh-hub-detail mk-price-tick" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mk-p52-index">{`0${active + 1}`.slice(-2)}</span>
              <h3 className="text-[length:var(--fs-h3)] font-medium text-[var(--text)] mk-bidi">
                {current.where}
              </h3>
              {current.comingSoon ? (
                <span className="mk-nabeeh-pill">{comingLabel}</span>
              ) : null}
            </div>
            {forLabel && current.forWho ? (
              <span className="text-[length:var(--fs-eyebrow)] text-[var(--text-muted)] mk-bidi">
                {forLabel}: <strong className="font-medium text-[var(--text)]">{current.forWho}</strong>
              </span>
            ) : null}
          </div>
          <p className="mk-page-dir mt-3 text-[length:var(--fs-ui)] leading-[1.7] text-[var(--text-secondary)]">
            {current.what}
          </p>
        </div>
      ) : null}
    </div>
  );
}

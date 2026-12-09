"use client";

import { useState } from "react";
import { NabeehCharacter, NabeehDome, type NabeehMood } from "@/components/ui";

/*
 * Interactive 3-step Nabeeh dialogue panel (Site Copy v5.1 §2.5 & Part C P2).
 *
 * Styled in Markyos v2's dark cobalt surface tokens. The animated Nabeeh Dome
 * peeks calmly up from the bottom edge and adapts its live expression to each
 * teaching step (Asks -> Shows -> Respects your call).
 */

export type NabeehDialogueData = {
  speaker: string;
  badge: string;
  steps: { label: string; text: string }[];
};

const STEP_MOODS: readonly NabeehMood[] = ["asking", "showing", "respecting"];

export function NabeehDialogue({ data }: { data: NabeehDialogueData }) {
  const [active, setActive] = useState(0);
  const current = data.steps[active] ?? data.steps[0];
  const mood: NabeehMood = STEP_MOODS[active] ?? "attentive";

  return (
    <figure className="mk-nabeeh-card">
      <figcaption className="mk-nabeeh-card-head">
        <span className="inline-flex items-center gap-2.5 text-[length:var(--fs-ui)] font-medium text-[var(--text)]">
          <NabeehDome size={24} />
          <span className="mk-bidi">{data.speaker}</span>
        </span>
      </figcaption>

      {data.steps.length > 1 ? (
        <div role="tablist" aria-label={data.badge} className="flex flex-wrap gap-2">
          {data.steps.map((step, idx) => (
            <button
              key={step.label}
              type="button"
              role="tab"
              aria-selected={active === idx}
              onClick={() => setActive(idx)}
              className="mk-nabeeh-tab mk-bidi"
            >
              <span className="mk-nabeeh-tab-num" aria-hidden="true">
                {`0${idx + 1}`}
              </span>
              <span>{step.label}</span>
            </button>
          ))}
        </div>
      ) : null}

      <div className="py-1">
        <p key={active} className="mk-nabeeh-quote mk-page-dir mk-price-tick">{current?.text ?? ""}</p>
      </div>

      {/* Animated Dome peeks calmly from the bottom edge, reacting live to each step. */}
      <div className="mk-nabeeh-dome-stage" aria-hidden="true">
        <div className="mk-nabeeh-dome-rise">
          <NabeehCharacter size={72} mood={mood} />
        </div>
      </div>
    </figure>
  );
}

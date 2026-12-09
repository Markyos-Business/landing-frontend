"use client";

import { useState } from "react";
import type { SiteCopy } from "@/content/types";
import { Chip, NabeehFace } from "@/components/ui";

/*
 * /platform/nabeeh #every-part: Nabeeh mark in the centre, the
 * parts of the platform around it, a line to each. Hovering or focusing a
 * part lights its line and shows its row (where, for whom, what it does).
 * Parts are buttons, so the map works by keyboard; the row is a polite live
 * region, and every row is also in the list under the map for anyone who
 * reads the page without it. Coming soon parts carry their chip. Nabeeh
 * listens while a part is pointed at or focused, and rests otherwise.
 */

type Part = { where: string; who: string; text: string; soon?: boolean };

export function BrainMap({ parts, label, columns, chips }: { parts: Part[]; label: string; columns: string[]; chips: SiteCopy["chips"] }) {
  const [active, setActive] = useState(0);
  const [engaged, setEngaged] = useState(false);
  const half = Math.ceil(parts.length / 2);
  const sides = [parts.slice(0, half), parts.slice(half)];
  const part = parts[active];

  const button = (p: Part, i: number, side: "start" | "end") => (
    <li key={p.where}>
      <button
        type="button"
        aria-pressed={active === i}
        onMouseEnter={() => {
          setActive(i);
          setEngaged(true);
        }}
        onMouseLeave={() => setEngaged(false)}
        onFocus={() => {
          setActive(i);
          setEngaged(true);
        }}
        onBlur={() => setEngaged(false)}
        onClick={() => setActive(i)}
        data-side={side}
        className="mk-v5-node mk-bidi"
      >
        <span>{p.where}</span>
        {p.soon ? <Chip chips={chips} /> : null}
      </button>
    </li>
  );

  return (
    <div>
      <div className="mk-v5-map">
        <ul className="mk-v5-map-side" data-side="start">{sides[0].map((p, i) => button(p, i, "start"))}</ul>
        <div className="mk-v5-map-core" aria-hidden="true">
          <NabeehFace size={96} label="" appear={false} state={engaged ? "listening" : "resting"} />
          <span className="mk-bidi">{label}</span>
        </div>
        <ul className="mk-v5-map-side" data-side="end">{sides[1].map((p, i) => button(p, i + half, "end"))}</ul>
      </div>

      <div className="mk-v5-map-row" aria-live="polite">
        <p className="mk-h3 mk-bidi">
          {part.where} {part.soon ? <Chip chips={chips} /> : null}
        </p>
        <p className="mk-bidi text-[length:var(--fs-ui)] text-[var(--text-muted)]">
          {columns[1]}: {part.who}
        </p>
        <p className="mk-bidi mt-2">{part.text}</p>
      </div>
    </div>
  );
}

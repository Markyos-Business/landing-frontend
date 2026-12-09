"use client";

import { LazyMotion, m, useReducedMotion } from "framer-motion";
import { NabeehFace } from "@/components/ui";

/*
 * 2.5 "One brain, every part": the mirror of the problem section. There,
 * five tools each held a piece; here one Nabeeh mark sits at the start
 * and a line runs out to each part of the platform. Each line lights up as
 * its row scrolls into view, once (`viewport.once`), so scrolling back up
 * does not replay it. Reduced motion: every line is already lit.
 */

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

export function BrandBrainMap({ label, columns, rows }: { label: string; columns: string[]; rows: string[][] }) {
  const still = useReducedMotion();
  return (
    <LazyMotion features={loadFeatures} strict>
      <div className="mk-v5-brain">
        <div className="mk-v5-brain-core" aria-hidden="true">
          <NabeehFace size={64} label="" appear={false} className="mk-v5-brain-mark" />
          <span className="mk-bidi">{label}</span>
        </div>
        <table className="mk-v5-brain-rows">
          <thead className="mk-sr-only">
            <tr>
              <th scope="col">{columns[0]}</th>
              <th scope="col">{columns[1]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([where, what]) => (
              <m.tr
                key={where}
                initial={still ? false : "off"}
                whileInView="on"
                viewport={{ once: true, amount: 0.8 }}
                className="mk-v5-brain-row"
              >
                <th scope="row" className="mk-bidi">
                  <m.span
                    aria-hidden="true"
                    className="mk-v5-brain-line"
                    variants={{ off: { scaleX: 0, opacity: 0.25 }, on: { scaleX: 1, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } } }}
                  />
                  {where}
                </th>
                <m.td
                  className="mk-bidi"
                  variants={{ off: { opacity: 0.45 }, on: { opacity: 1, transition: { duration: 0.4, delay: 0.15 } } }}
                >
                  {what}
                </m.td>
              </m.tr>
            ))}
          </tbody>
        </table>
      </div>
    </LazyMotion>
  );
}

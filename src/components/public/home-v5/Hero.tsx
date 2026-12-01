"use client";

import Link from "next/link";
import { LazyMotion, m, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { BrandHub } from "@/components/public/mock/BrandHub";
import { Icon } from "@/components/ui";

/*
 * The interactive hero, site copy v5.3 §2.2 and §3.
 *
 * Entrance (§3.2): eyebrow → H1 line 1 → line 2 → sub and buttons → cards
 * (from blurred and dim) → tags → the window slides up. Every step is
 * `opacity 0, y 20, blur 8px → 0`, staggered. The motion features load
 * lazily (LazyMotion), after the first frame.
 *
 * Both cards sit in the same container as the window, anchored to its
 * centre (`inset-inline-start: 50%; top: 50%`) plus an offset, so card 1 is
 * on the right in Arabic and on the left in English without a branch: the
 * offset is logical, the dir does the mirroring. Below 810px they leave the
 * stage and sit above the window (CSS, `.mk-v5-cards`).
 *
 * The tags under the cards label who did what. They are never cursors:
 * Markyos has no live co-editing (§3.3).
 *
 * Reduced motion: stills. `initial={false}` renders the settled state.
 * No JavaScript: a <noscript> rule in the page forces `[data-enter]` visible.
 */

export type HeroCopy = {
  eyebrow: string;
  line1: string;
  line2: string;
  sub: string;
  studio: string;
  company: string;
  under: string;
  sample: string;
  cardOne: { file: string; tag: string };
  cardTwo: { post: string; score: string; badge: string; tag: string };
};

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

const EASE = [0.22, 1, 0.36, 1] as const;
const item: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  shown: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE, delay: 0.1 + i * 0.08 },
  }),
};

function Enter({ i, as = "div", className, children }: { i: number; as?: "div" | "p" | "span"; className?: string; children: ReactNode }) {
  const C = m[as];
  return (
    <C data-enter variants={item} custom={i} className={className}>
      {children}
    </C>
  );
}

/**
 * `sampleHref` is the demo brand's public hub (Nakhla). Its address is still
 * [CONFIRM] in the deck, so the link renders only once it is set: a link to
 * a hub that does not exist would be the first broken thing on the site.
 */
export function Hero({ copy, locale, sampleHref }: { copy: HeroCopy; locale: Locale; sampleHref: string | null }) {
  const still = useReducedMotion();

  return (
    <LazyMotion features={loadFeatures} strict>
      <m.section
        className="mk-v5-hero"
        aria-labelledby="hero-h1"
        initial={still ? false : "hidden"}
        animate="shown"
      >
        <div className="mk-container text-center">
          <Enter i={0} as="p" className="mk-v5-eyebrow mk-bidi">
            {copy.eyebrow}
          </Enter>

          {/* Two lines, each its own span with a hard break, animated separately. */}
          <h1 id="hero-h1" className="mk-v5-h1 mk-bidi">
            <Enter i={1} as="span" className="block">
              {copy.line1}
            </Enter>
            <Enter i={2} as="span" className="block">
              {copy.line2}
            </Enter>
          </h1>

          <Enter i={3} as="p" className="mk-v5-sub mk-bidi">
            {copy.sub}
          </Enter>

          {/* Two buttons of equal weight: the visitor picks themselves. */}
          <Enter i={4} className="mk-v5-buttons">
            <Link href={localeHref(locale, "/start?type=studio")} prefetch={false} className="mk-btn mk-solid">
              <span className="mk-bidi">{copy.studio}</span>
            </Link>
            <Link href={localeHref(locale, "/start?type=company")} prefetch={false} className="mk-btn mk-solid">
              <span className="mk-bidi">{copy.company}</span>
            </Link>
          </Enter>

          <Enter i={5} as="p" className="mk-v5-under mk-bidi">
            {copy.under}
            {sampleHref ? (
              <>
                {" "}
                <a href={sampleHref} className="mk-v5-link">
                  {copy.sample}
                </a>
              </>
            ) : null}
          </Enter>
        </div>

        <div className="mk-v5-stage">
          <div className="mk-v5-cards">
            <Enter i={6} className="mk-v5-card mk-v5-card-one">
              <span className="mk-v5-file" dir="ltr">
                <Icon name="layers" size={16} />
                {copy.cardOne.file}
              </span>
              <Enter i={8} as="span" className="mk-v5-tag mk-bidi">
                {copy.cardOne.tag}
              </Enter>
            </Enter>

            <Enter i={7} className="mk-v5-card mk-v5-card-two">
              <span className="mk-v5-post mk-bidi">{copy.cardTwo.post}</span>
              <span className="mk-v5-score">
                <b>{copy.cardTwo.score}</b>
                <span className="mk-bidi">{copy.cardTwo.badge}</span>
              </span>
              <Enter i={9} as="span" className="mk-v5-tag mk-bidi">
                {copy.cardTwo.tag}
              </Enter>
            </Enter>
          </div>

          {/* The demo brand's hub, in the page language. Decorative: the
              words around it say what it shows. */}
          <Enter i={10} className="mk-v5-window">
            <div aria-hidden="true" inert>
              <BrandHub locale={locale} />
            </div>
          </Enter>
        </div>
      </m.section>
    </LazyMotion>
  );
}

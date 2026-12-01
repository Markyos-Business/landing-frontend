"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, LazyMotion, m, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { Icon } from "@/components/ui";

/*
 * 2.4 One home: the hero's product story, continued (§3.2).
 *
 * Wide screens with motion: the section pins and the window moves through
 * the three stages as the reader scrolls. Create shows the guide building
 * and card 1 dropping in (a tween of x and y to 0, as the hero anchored it);
 * Deliver shows the ownership chip moving to the client; Run drops card 2
 * in with its tone score.
 *
 * Reduced motion, or below 810px: no pinning. The stages become tabs, and
 * on a phone the panels are a swipeable row (scroll snap) the tabs follow.
 *
 * The window's screens are the site's product mocks, loaded lazily (they are
 * below the fold) and decorative: the stage text says what each one shows.
 * No moodboard anywhere in the story (§3.3).
 */

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

const GuidelinesBuilder = dynamic(() => import("@/components/public/mock/GuidelinesBuilder").then((x) => x.GuidelinesBuilder));
const HandoffCard = dynamic(() => import("@/components/public/mock/HandoffCard").then((x) => x.HandoffCard));
const ToneResult = dynamic(() => import("@/components/public/mock/ToneResult").then((x) => x.ToneResult));

type Stage = { id: "create" | "deliver" | "run"; name: string; line: string; who: string };
export type OneHomeCopy = {
  headline: string;
  lead: string;
  chain: string[];
  stagesLabel: string;
  stages: Stage[];
  middle: string;
  link: string;
};
type Cards = { cardOne: { file: string; tag: string }; cardTwo: { post: string; score: string; badge: string; tag: string } };

/* Pinned only where it can be: wide, and the reader has not asked for less motion. */
const QUERY = "(min-width: 810px) and (prefers-reduced-motion: no-preference)";
function usePinned() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(QUERY);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

function Screen({ stage, locale, cards, animate }: { stage: Stage["id"]; locale: Locale; cards: Cards; animate: boolean }) {
  const drop = animate ? { initial: { opacity: 0, x: 60, y: -80 }, animate: { opacity: 1, x: 0, y: 0 }, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } } : {};
  let body: ReactNode = null;
  let card: ReactNode = null;
  if (stage === "create") {
    body = <GuidelinesBuilder locale={locale} />;
    card = (
      <m.div {...drop} className="mk-v5-card mk-v5-drop">
        <span className="mk-v5-file" dir="ltr">
          <Icon name="layers" size={16} />
          {cards.cardOne.file}
        </span>
        <span className="mk-v5-tag mk-bidi">{cards.cardOne.tag}</span>
      </m.div>
    );
  } else if (stage === "deliver") {
    body = <HandoffCard locale={locale} />;
  } else {
    body = <ToneResult locale={locale} />;
    card = (
      <m.div {...drop} className="mk-v5-card mk-v5-drop">
        <span className="mk-v5-post mk-bidi">{cards.cardTwo.post}</span>
        <span className="mk-v5-score">
          <b>{cards.cardTwo.score}</b>
          <span className="mk-bidi">{cards.cardTwo.badge}</span>
        </span>
        <span className="mk-v5-tag mk-bidi">{cards.cardTwo.tag}</span>
      </m.div>
    );
  }
  return (
    <div className="mk-v5-screen" aria-hidden="true" inert>
      {body}
      {card}
    </div>
  );
}

function StageText({ stage, active }: { stage: Stage; active: boolean }) {
  return (
    <div className="mk-v5-stage-text" data-active={active}>
      <p className="mk-h3 mk-bidi">{stage.name}</p>
      <p className="mk-bidi">{stage.line}</p>
      <p className="mk-bidi text-[length:var(--fs-ui)] text-[var(--text-muted)]">{stage.who}</p>
    </div>
  );
}

export function OneHome({ copy, cards, locale }: { copy: OneHomeCopy; cards: Cards; locale: Locale }) {
  const pinned = usePinned();
  return (
    <section className="mk-section" aria-labelledby="one-home-h">
      <div className="mk-container">
        <h2 id="one-home-h" className="mk-h2 mk-bidi max-w-3xl">
          {copy.headline}
        </h2>
        <div className="mt-6 max-w-2xl space-y-1">
          <p className="mk-lead mk-bidi">{copy.lead}</p>
          {copy.chain.map((line) => (
            <p key={line} className="mk-lead mk-bidi text-[var(--text-muted)]">
              {line}
            </p>
          ))}
        </div>
      </div>

      <LazyMotion features={loadFeatures} strict>
        {pinned ? <Pinned copy={copy} cards={cards} locale={locale} /> : <Tabbed copy={copy} cards={cards} locale={locale} />}
      </LazyMotion>

      <div className="mk-container mt-10">
        <p className="mk-v5-middle mk-bidi">{copy.middle}</p>
        <Link href={localeHref(locale, "/platform")} className="mk-v5-link mt-3 inline-block">
          {copy.link}
        </Link>
      </div>
    </section>
  );
}

function Pinned({ copy, cards, locale }: { copy: OneHomeCopy; cards: Cards; locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [index, setIndex] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setIndex(Math.min(2, Math.floor(p * 3))));
  const stage = copy.stages[index];

  return (
    <div ref={ref} className="mk-v5-pin" style={{ blockSize: "300vh" }}>
      <div className="mk-v5-pin-inner mk-container">
        <div className="mk-v5-stage-list" role="list" aria-label={copy.stagesLabel}>
          {copy.stages.map((s, i) => (
            <div role="listitem" key={s.id}>
              <StageText stage={s} active={i === index} />
            </div>
          ))}
        </div>
        <div className="mk-v5-window mk-v5-window-story">
          <AnimatePresence mode="wait">
            <m.div key={stage.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
              <Screen stage={stage.id} locale={locale} cards={cards} animate />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Tabbed({ copy, cards, locale }: { copy: OneHomeCopy; cards: Cards; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);

  const go = (i: number) => {
    setIndex(i);
    // On a phone the panels are a swipeable row: bring the chosen one in.
    // `inline: "start"` is logical, so it is right in Arabic too.
    const row = rowRef.current;
    const panel = row?.children[i] as HTMLElement | undefined;
    if (row && panel && row.scrollWidth > row.clientWidth) panel.scrollIntoView({ inline: "start", block: "nearest" });
  };

  // A swipe moves the row; the tab follows the panel that is most in view.
  const onScroll = () => {
    const row = rowRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const w = row.clientWidth;
    const i = Math.round(Math.abs(row.scrollLeft) / w);
    if (i !== index && i >= 0 && i < copy.stages.length) setIndex(i);
  };

  return (
    <div className="mk-container mt-10">
      <div role="tablist" aria-label={copy.stagesLabel} className="mk-v5-tabs">
        {copy.stages.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            id={`stage-tab-${s.id}`}
            aria-selected={i === index}
            aria-controls={`stage-panel-${s.id}`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => go(i)}
            className="mk-v5-tab mk-bidi"
          >
            {s.name}
          </button>
        ))}
      </div>
      <div ref={rowRef} onScroll={onScroll} className="mk-v5-swipe">
        {copy.stages.map((s, i) => (
          <div
            key={s.id}
            role="tabpanel"
            id={`stage-panel-${s.id}`}
            aria-labelledby={`stage-tab-${s.id}`}
            data-active={i === index}
            className="mk-v5-panel"
          >
            <StageText stage={s} active />
            <div className="mk-v5-window mk-v5-window-story">
              <Screen stage={s.id} locale={locale} cards={cards} animate={false} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

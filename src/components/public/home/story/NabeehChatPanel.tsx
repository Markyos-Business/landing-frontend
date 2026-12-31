"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Icon, NabeehFace, type NabeehState } from "@/components/ui";
import type { Locale } from "@/lib/i18n/locales";
import { localeHref } from "@/lib/i18n/href";
import { AnimatedNabeeh } from "@/components/ui/brand/AnimatedNabeeh";
import { NabeehMotion } from "./NabeehMotion";
import { PreviewTabs } from "./PreviewTabs";
import css from "./NabeehPreview.module.css";

type Turn = {
  topic: string;
  question: string;
  answer: string;
  detail: string;
  source: string;
  href: string;
  state: NabeehState;
  badge?: string;
  caption?: string;
};

export function NabeehChatPanel({ locale, label, turns, children, action }: {
  locale: Locale;
  label: string;
  turns: Turn[];
  children: ReactNode;
  action?: ReactNode;
}) {
  const id = useId();
  const ar = locale === "ar";
  const [active, setActive] = useState(0);
  const [thinking, setThinking] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  function select(index: number) {
    window.clearTimeout(timer.current);
    setActive(index);
    const wait = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setThinking(wait);
    if (wait) timer.current = window.setTimeout(() => setThinking(false), 900);
  }
  const turn = turns[active];
  const next = (active + 1) % turns.length;
  const tabs = (
    <PreviewTabs id={id} label={label} locale={locale} active={active} select={select}
      vertical={!!action} className={action ? css.options : css.topics}
      items={turns.map(t => <>{t.topic}{t.badge && <small>{t.badge}</small>}</>)} />
  );
  return (
    <div className={css.layout} data-preview>
      <div>{children}{action && tabs}{action}</div>
      <div>
        {!action && tabs}
        <div data-preview-panel className={css.chat} role="tabpanel" id={id} aria-labelledby={id + "-" + active}>
          <div className={css.header}>
            <div>
              <strong>{ar ? "المساعد نبيه" : "Nabeeh"}</strong>
              {action ? <span>{ar ? "معاينة تفاعلية" : "Interactive preview"}</span> :
                <span className={css.hint}>{ar ? "اضغط على نبيه لسؤال آخر" : "Tap Nabeeh for another question"}</span>}
              <button className={css.replay} type="button" onClick={() => select(active)}>
                <Icon name="history" size={16} />{ar ? "إعادة" : "Replay"}
              </button>
            </div>
            {action ? <NabeehMotion locale={locale} scene="asks" paused={thinking} /> : (
              <AnimatedNabeeh className={css.ask} locale={locale} state={thinking ? "thinking" : turn.state}
                label={ar ? "سؤال آخر لنبيه" : "Ask Nabeeh another question"}
                onNext={() => select(next)} />
            )}
          </div>
          <div className={css.log} aria-live="polite" aria-atomic="true" aria-busy={thinking}>
            <p className={css.question}>{turn.question}</p>
            <div className={css.reply}>
              <NabeehFace locale={locale} state={thinking ? "thinking" : turn.state} size={28} label="" />
              {thinking ? <Image unoptimized width={28} height={28} src="/brand/motion/markyos-loader-star-ink-v1.svg"
                alt={ar ? "نبيه يفكّر" : "Nabeeh is thinking"} /> : (
                <div>
                  <strong>{turn.answer}</strong>
                  <p>{turn.detail}</p>
                  {turn.source && <small><Icon name="book" size={15} />{turn.source}</small>}
                </div>
              )}
            </div>
          </div>
          {action && <button className={css.prompt} type="button" onClick={() => select(next)}>
            {turns[next].question}<span><Icon name="arrowUp" size={18} /></span>
          </button>}
          <div className={css.footer}>
            <span>{turn.caption ?? turn.topic}</span>
            <a className="mk-text-action" href={localeHref(locale, turn.href)}>{ar ? "استكشف الميزة" : "Explore feature"}</a>
          </div>
        </div>
      </div>
    </div>
  );
}

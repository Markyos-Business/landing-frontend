"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, type ReactNode } from "react";
import { Icon, NabeehFace, type NabeehState } from "@/components/ui";
import type { Locale } from "@/lib/i18n/locales";
import { localeHref } from "@/lib/i18n/href";
import { useNabeehDemo } from "./useNabeehDemo";
import { NabeehMotion } from "./NabeehMotion";
import { PreviewTabs } from "./PreviewTabs";
import css from "./NabeehPreview.module.css";

export type NabeehTurn = {
  topic: string;
  question: string;
  answer: string;
  detail: string;
  source?: string;
  excerpt?: string;
  href: string;
  state: NabeehState;
  badge?: string;
  caption?: string;
};

export function NabeehChatPanel({ locale, label, turns, children, action, inlineTopics = false }: {
  locale: Locale;
  label: string;
  turns: NabeehTurn[];
  children: ReactNode;
  action?: ReactNode;
  inlineTopics?: boolean;
}) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const ar = locale === "ar";
  const { active, thinking, select } = useNabeehDemo();
  const turn = turns[active];
  const next = (active + 1) % turns.length;
  const tabs = (
    <PreviewTabs id={id} label={label} locale={locale} active={active} select={select}
      vertical={!inlineTopics} className={css.options}
      items={turns.map(t => <>{t.topic}{t.badge && <small>{t.badge}</small>}</>)} />
  );
  return (
    <div className={css.layout} data-preview data-inline-topics={inlineTopics || undefined}>
      <div>
        {children}
        {inlineTopics ? (
          <div className={css.chooser} onClick={event => {
            if (event.detail && (event.target as HTMLElement).closest("button") && matchMedia("(max-width: 980px)").matches) {
              panel.current?.scrollIntoView({ block: "nearest" });
            }
          }}>
            <strong>{label}</strong>
            {tabs}
          </div>
        ) : tabs}
        {action}
      </div>
      <div>
        <div ref={panel} data-nabeeh-chat className={css.chat} role="tabpanel" id={id} aria-labelledby={id + "-" + active}>
          <div className={css.header}>
            <div>
              <strong>{ar ? "المساعد نبيه" : "Nabeeh"}</strong>
              <span>{ar ? "معاينة تفاعلية" : "Interactive preview"}</span>
              <button className={css.replay} type="button" onClick={() => select(active)}>
                <Icon name="history" size={16} />{ar ? "إعادة" : "Replay"}
              </button>
            </div>
            <button
              type="button"
              className={css.characterButton}
              aria-label={ar ? "اسأل نبيه سؤالًا آخر" : "Ask Nabeeh another question"}
              onClick={() => select(next)}
            >
              <NabeehMotion locale={locale} scene="asks" paused={thinking} />
            </button>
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
                  {turn.source && (turn.excerpt ? (
                    <details className={css.source}>
                      <summary><Icon name="book" size={15} />{turn.source}<Icon name="chevron" size={13} /></summary>
                      <p>{turn.excerpt}</p>
                    </details>
                  ) : <small><Icon name="book" size={15} />{turn.source}</small>)}
                </div>
              )}
            </div>
          </div>
          <button className={css.prompt} type="button" onClick={() => select(next)}>
            {turns[next].question}<span><Icon name="arrowUp" size={18} /></span>
          </button>
          <div className={css.footer}>
            <span>{turn.caption ?? turn.topic}</span>
            <Link className="mk-text-action" href={localeHref(locale, turn.href)}>{ar ? "استكشف الميزة" : "Explore feature"}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

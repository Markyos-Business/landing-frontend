import type { ReactNode } from "react";
import { Button, Icon, NabeehCharacter, NabeehDome, type NabeehMood } from "@/components/ui";
import type { Locale } from "@/lib/i18n/locales";
import css from "./NabeehPreview.module.css";

type PanelProps = {
  id: string;
  locale: Locale;
  mood?: NabeehMood;
  children: ReactNode;
  prompt: ReactNode;
  caption: string;
  href: string;
  onReset: () => void;
  onPrompt: () => void;
};

export function NabeehChatPanel({
  id, locale, mood, children, prompt, caption, href, onReset, onPrompt,
}: PanelProps) {
  const ar = locale === "ar";
  return (
    <div data-preview-panel className={css.chat} id={id}>
      <div className={css.header}>
        {mood ? <NabeehCharacter size={36} mood={mood} /> : <NabeehDome locale={locale} size={36} />}
        <strong>{ar ? "المساعد نبيه" : "Nabeeh"}</strong>
        <span>{ar ? "معاينة تفاعلية" : "Interactive preview"}</span>
        <button type="button" aria-label={ar ? "إعادة المعاينة" : "Reset preview"} onClick={onReset}>
          {ar ? "إعادة" : "Reset"}
        </button>
      </div>
      {children}
      <button className={css.prompt} type="button" onClick={onPrompt}>
        <span>{prompt}</span>
        <span><Icon name="commentDots" size={18} /></span>
      </button>
      <div className={css.footer}>
        <span>{caption}</span>
        <Button cta={{ label: ar ? "استكشف الميزة" : "Explore feature", href }}
          locale={locale} variant="outline" size="sm" />
      </div>
    </div>
  );
}

export function NabeehExchange({ question, answer, detail, source, typing }: {
  question: ReactNode;
  answer: ReactNode;
  detail: ReactNode;
  source?: ReactNode;
  typing?: ReactNode;
}) {
  return (
    <>
      <p className={`${css.question} mk-nabeeh-bubble-q`}>{question}</p>
      <div className={css.reply}>
        <div className={`${css.response} mk-nabeeh-bubble-a`}>
          <strong>{answer}</strong>
          <p>{detail}</p>
          {source && <small><Icon name="book" size={15} />{source}</small>}
        </div>
        {typing}
      </div>
    </>
  );
}

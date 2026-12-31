"use client";

import { useId, useState } from "react";
import type { FeatureOverview } from "@/content/pages/types";
import type { Locale } from "@/lib/i18n/locales";
import { NabeehFace } from "@/components/ui";
import { PreviewTabs } from "../home/story/PreviewTabs";
import css from "./NabeehDemo.module.css";

// The examples are local to the demo. No message is published or sent.
export function NabeehTasks({ items, locale }: {
  items: FeatureOverview["benefits"]["items"];
  locale: Locale;
}) {
  const id = useId();
  const [active, setActive] = useState(0);
  const [morning, setMorning] = useState(true);
  const [accepted, setAccepted] = useState(false);
  const t = (ar: string, en: string) => locale === "ar" ? ar : en;
  const goal = morning ? t("سرعة الخدمة", "Fast service") : t("هدوء المكان", "Quiet seating");
  const draft = morning
    ? t("قهوتك على طريقك. اطلبها الآن وخذها قبل الدوام.", "Coffee on your way to work. Order now and pick it up before your shift.")
    : t("خذ وقتك. قهوتك وركنك الهادئ بانتظارك بعد العمل.", "Take your time. Your coffee and a quiet corner are waiting after work.");
  const label = t("مثال من مقهى نجد", "Najd Café example");
  const advance = (index: number) => {
    setActive(index);
    document.getElementById(id + "-" + index)?.focus({ preventScroll: true });
  };
  const choose = (value: boolean) => {
    if (morning !== value) setAccepted(false);
    setMorning(value);
  };

  return (
    <div className={css.tasks}>
      <PreviewTabs id={id} label={label} locale={locale} active={active} select={setActive}
        className={css.modes} items={items.map(item => item.title)} />
      <div role="tabpanel" aria-labelledby={id + "-" + active} id={id} className={css.task}>
        <div>
          <NabeehFace locale={locale} size={48} label="" state={active === 1 ? "flagging" : active === 2 ? "asking" : "listening"} />
          <h3>{items[active].title}</h3>
          <p>{items[active].body}</p>
        </div>
        <div className={css.example} key={active} aria-live="polite">
          <small>{label}</small>
          {active === 0 ? <>
            <strong>{t("ما أهم وعد نقدّمه لزبون المقهى؟", "What’s our main promise to café guests?")}</strong>
            <p>{goal} · {t("من تموضع البراند", "From brand positioning")}</p>
            <button type="button" onClick={() => advance(1)}>{t("راجع سبب القرار", "See how we decided")}</button>
          </> : active === 1 ? <>
            <strong>{t("الاستبيان يطلب السرعة، والمكالمة تركّز على الهدوء. أيهما الأولوية؟", "The brief says fast service. The call notes say quiet seating. Which takes priority?")}</strong>
            <div className={css.priority}>
              <button type="button" aria-pressed={morning} onClick={() => choose(true)}>{t("الصباح", "Morning")}</button>
              <button type="button" aria-pressed={!morning} onClick={() => choose(false)}>{t("المساء", "Evening")}</button>
            </div>
            <p>{goal}</p>
            <button type="button" onClick={() => advance(2)}>{t("اعرض المسودة", "Preview the draft")}</button>
          </> : <>
            <strong>{draft}</strong>
            <p>{accepted ? t("اعتمدت المسودة في هذا المثال.", "Draft approved in this demo.") : goal}</p>
            <button type="button" onClick={() => setAccepted(!accepted)}>
              {accepted ? t("تراجع عن الاعتماد", "Undo approval") : t("اعتمد المسودة", "Approve draft")}
            </button>
          </>}
        </div>
      </div>
    </div>
  );
}

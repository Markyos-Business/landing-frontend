"use client";

import { useId, useState } from "react";
import { NabeehFace } from "@/components/ui";
import type { Locale } from "@/lib/i18n/locales";
import { PreviewTabs } from "../home/story/PreviewTabs";
import css from "../home/story/NabeehPreview.module.css";

export type NabeehPartRow = {
  where: string;
  forWho?: string;
  what: string;
  comingSoon?: boolean;
};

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
  const id = useId();
  const current = rows[active];
  const moods = ["asking", "flagging", "listening", "thinking", "resting", "asking"] as const;
  return (
    <div className={css.orb}>
      <PreviewTabs id={id} locale={locale} active={active} select={setActive}
        className="mk-page-dir" label={locale === "ar" ? "المساعد نبيه" : "Nabeeh"}
        items={rows.map(row => <>{row.where} {row.comingSoon && <small>{comingLabel}</small>}</>)} />
      <div role="tabpanel" id={id} aria-labelledby={id + "-" + active}>
        <p aria-live="polite">
          <strong>{current.where}</strong>
          {current.forWho && <small>{forLabel} {current.forWho} </small>}
          {current.what}
        </p>
        <NabeehFace locale={locale} boxed={false} state={moods[active]} size={300} label="" />
      </div>
    </div>
  );
}

"use client";

import { useId, useState } from "react";
import { AnimatedNabeeh } from "@/components/ui/brand/AnimatedNabeeh";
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
    <div className={css.orb} data-preview>
      <PreviewTabs id={id} locale={locale} active={active} select={setActive}
        className="mk-page-dir" label={locale === "ar" ? "المساعد نبيه" : "Nabeeh"}
        items={rows.map(row => <>{row.where} {row.comingSoon && <small>{comingLabel}</small>}</>)} />
      <div role="tabpanel" id={id} aria-labelledby={id + "-" + active}>
        <p aria-live="polite">
          <strong>{current.where}</strong>
          {current.forWho && <small>{forLabel} {current.forWho} </small>}
          {current.what}
        </p>
        <AnimatedNabeeh className={css.explore} locale={locale} state={moods[active] ?? "resting"}
          label={locale === "ar" ? "استكشف دور نبيه التالي" : "Explore Nabeeh’s next role"}
          onNext={() => setActive((active + 1) % rows.length)} />
      </div>
    </div>
  );
}

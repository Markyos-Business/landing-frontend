"use client";

import { useState } from "react";
import { NabeehFace } from "@/components/ui";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import css from "./IdentityLayers.module.css";

export function PositioningDemo({ mock, locale }: { mock: HomeCopy["hero"]["mock"]; locale: Locale }) {
  const [choice, choose] = useState<"example" | "keep">();
  const ar = locale === "ar";
  const example = ar ? "قهوة يومية لطلاب الجامعة، بسعر الطالب." : "Daily coffee for university students, at a student price.";
  const suggestion = ar ? "جرّب هذه الصياغة، وعدّلها كما تشاء. القرار لك." : "Try this wording and edit it as you like. It’s your call.";
  const kept = ar ? "حفظت قرارك كما كتبته." : "I’ve kept your decision as written.";
  return (
    <div>
      <h2>{mock.panelTitle}</h2>
      <div aria-live="polite" aria-atomic="true">
        <p>{choice === "example" ? example : mock.panelBody}</p>
        <div className={css.says}>
          <NabeehFace locale={locale} state={choice === "keep" ? "pleased" : choice ? "listening" : "asking"} size={36} label="" />
          <p><strong>{mock.nabeehLabel}</strong> {choice === "keep" ? kept : choice ? suggestion : mock.suggestion}</p>
        </div>
      </div>
      <div className={css.actions}>
        <button type="button" className="mk-btn mk-btn-sm mk-solid" onClick={() => choose("example")}>{mock.actions[0]}</button>
        <button type="button" className="mk-btn mk-btn-sm mk-outline" onClick={() => choose("keep")}>{mock.actions[1]}</button>
      </div>
    </div>
  );
}

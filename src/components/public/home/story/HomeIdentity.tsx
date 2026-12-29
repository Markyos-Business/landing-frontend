"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n/locales";
import { Cup, Swatches } from "../../pages/blocks/IdentityControls";
import s from "./HomeIdentity.module.css";

function Wordmark() {
  return (
    <div className={s.wordmark}>
      <strong lang="ar">نخلة</strong>
      <small>NAKHLA</small>
    </div>
  );
}

export function HomeIdentity({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const id = useId();
  const [choice, setChoice] = useState(1);
  const names = ar
    ? ["أخضر النخيل", "الأزرق الملكي", "الطيني"]
    : ["Palm green", "Royal blue", "Clay"];
  const label = ar ? "غيّر لون هوية نخلة" : "Try Nakhla’s brand colors";
  return (
    <div className={s.sample} data-color={choice}>
      <div
        id={id}
        className={s.desk}
        dir="rtl"
        role="img"
        aria-label={
          ar
            ? "عبوة بن وكوب من نخلة بلون " + names[choice]
            : "Nakhla coffee bag and cup in " + names[choice]
        }
      >
        <div className={s.shadow} />
        <div className={s.bag}>
          <div className={s.front}>
            <div className={s.stamp} dir="ltr">
              <span>RIYADH</span>
              <span>250 G</span>
            </div>
            <Wordmark />
            <div className={s.roast}>
              <span lang="ar">خلطة الدار</span>
              <span>HOUSE BLEND</span>
            </div>
          </div>
        </div>
        <div className={s.cup}>
          <Cup>
            <div className={s.sleeve}>
              <Wordmark />
            </div>
          </Cup>
        </div>
      </div>
      <div className={s.tools}>
        <span>{label}</span>
        <Swatches
          id={id}
          label={label}
          colors={names}
          choice={choice}
          setChoice={setChoice}
        />
      </div>
    </div>
  );
}

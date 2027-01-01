"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { zarookAssets, zarookColors, zarookExample } from "@/content/zarook";
import type { Locale } from "@/lib/i18n/locales";
import { Swatches } from "../../pages/blocks/IdentityControls";
import s from "./HomeIdentity.module.css";

export function HomeIdentity({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const id = useId();
  const [choice, setChoice] = useState(1);
  const color = zarookColors[choice];
  const label = ar ? "غيّر لون عبوات زاروك" : "Try Zarook’s packaging colors";

  return (
    <figure className={s.sample}>
      <div id={id} className={s.desk} aria-live="polite">
        <Image
          src={`${zarookAssets}/zarook-${color.ground}-2x.webp`}
          width={1300}
          height={952}
          sizes="(max-width: 800px) 92vw, 560px"
          alt={ar
            ? `عبوة بن وكوب من زاروك بلون «${color.ar}»`
            : `Zarook coffee bag and cup in ${color.en}`}
        />
      </div>
      <figcaption className={s.tools}>
        <span>{zarookExample[locale]}</span>
        <Swatches id={id} label={label} locale={locale} choice={choice} setChoice={setChoice} />
      </figcaption>
    </figure>
  );
}

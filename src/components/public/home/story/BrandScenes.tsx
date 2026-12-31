"use client";

import { useId, useState } from "react";
import { usePreviewMotion } from "./usePreviewMotion";
import Image from "next/image";
import { PreviewTabs } from "./PreviewTabs";
import type { Locale } from "@/lib/i18n/locales";
import css from "./BrandScenes.module.css";

export function BrandConnections({ locale }: { locale: Locale }) {
  const diagram = usePreviewMotion();
  const id = useId();

  const ar = locale === "ar";
  const [index, setIndex] = useState(0);
  const examples = ar ? [
    ["المصطلحات", "كيف نكتب الاسم بالإنجليزية؟", "Zarook"],
    ["النبرة", "كيف نعتذر للعميل؟", "نعتذر مباشرة، ونذكر موعد التوصيل المؤكد."],
    ["الجمهور", "لمن نكتب؟", "لطلاب الجامعة، وقهوتهم اليومية."]
  ] : [
    ["Terms", "How do we write the brand name in Arabic?", "زاروك"],
    ["Voice", "How do we handle a delay?", "Apologize directly and give the confirmed delivery date."],
    ["Audience", "Who are we writing for?", "University students looking for everyday coffee."]
  ];
  /*
   * ChatGPT and Claude are the two apps the product documents step by step
   * (markyos-frontend, src/features/settings/connect-steps-copy.ts). The
   * third tile names no product: it is "any other MCP client", which is how
   * the AI Connector spec describes the rest. Antigravity was here until
   * 19 Dec 2026 and is in neither source.
   */
  const tools = [
    { label: "ChatGPT", logo: css.openai, latin: true },
    { label: "Claude", logo: css.claude, latin: true },
    { label: ar ? "أدوات MCP أخرى" : "Other MCP apps", logo: css.mcp, latin: false },
  ];
  const icons = ["guideline", "voice", "team"] as const;

  return (
    <div className={css.diagram}>
      <div ref={diagram} className={css.connections} dir={ar ? "rtl" : "ltr"}>
        <div className={css.tracks} aria-hidden="true">
          {tools.map(({ label }, i) => (
            <span key={label} className={css.route}>
              <span className={css.incoming} />
              <span className={css.outgoing} data-selected={i === index} />
            </span>
          ))}
        </div>
        <div className={css.column}>
          {tools.map(({ label, logo, latin }) => (
            <div key={label} className={css.node}>
              <span className={logo} aria-hidden="true" />
              <span className={css.caption} dir={latin ? "ltr" : undefined}>{label}</span>
            </div>
          ))}
        </div>
        <div className={css.core} role="img" aria-label={ar ? "ماركيوس" : "Markyos"} />
        <PreviewTabs id={id} active={index} vertical select={setIndex} locale={locale}
          label={ar ? "أمثلة من دليل البراند" : "Brand guide examples"} className={css.column}
          items={examples.map(([label], i) => (
            <>
              <Image unoptimized alt="" width={24} height={24} src={`/brand/icons/markyos-icon-${icons[i]}-ink-v1.svg`} />
              <span className={css.caption}>{label}</span>
            </>
          ))} />
      </div>
      <div role="tabpanel" id={id} aria-labelledby={id + "-" + index}
        aria-live="polite" aria-atomic="true" className={css.answer}>
        <div key={index}>
          <strong>{examples[index][1]}</strong>
          <div className={css.value}><bdi>{examples[index][2]}</bdi></div>
          <small>{ar ? "مثال توضيحي من دليل زاروك · قراءة فقط" : "Illustration from Zarook’s guide · Read only"}</small>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { usePreviewMotion } from "./usePreviewMotion";
import { Icon } from "@/components/ui";
import type { Locale } from "@/lib/i18n/locales";
import css from "./BrandScenes.module.css";

export function BrandConnections({ locale }: { locale: Locale }) {
  const diagram = usePreviewMotion();
  const answer = usePreviewMotion(true);

  const ar = locale==="ar";
  const [index,setIndex]=useState(0);
  const examples=ar ? [
    ["المصطلحات","كيف نكتب الاسم بالإنجليزية؟","Nakhla"],
    ["النبرة","كيف نعتذر للعميل؟","نعتذر مباشرة، ونذكر موعد التوصيل المؤكد."],
    ["الجمهور","لمن نكتب؟","لطلاب الجامعة، وقهوتهم اليومية."]
  ] : [
    ["Terms","How do we write the brand name in Arabic?","نخلة"],
    ["Voice","How do we handle a delay?","Apologize directly and give the confirmed delivery date."],
    ["Audience","Who are we writing for?","University students looking for everyday coffee."]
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
  const icons = ["book", "commentDots", "users"] as const;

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
        <div className={css.column} role="group" aria-label={ar ? "أمثلة من دليل البراند" : "Brand guide examples"}>
          {examples.map(([label], i) => (
            <button key={label} type="button" className={css.node}
              aria-pressed={index === i} onClick={() => setIndex(i)}>
              <Icon name={icons[i]} size={22} />
              <span className={css.caption}>{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div ref={answer} aria-live="polite" aria-atomic="true" className={css.answer}>
        <div key={index}>
          <strong>{examples[index][1]}</strong>
          <div className={css.value}><bdi>{examples[index][2]}</bdi></div>
          <small>{ar ? "مثال توضيحي من دليل نخلة · قراءة فقط" : "Illustration from Nakhla’s guide · Read only"}</small>
        </div>
      </div>
    </div>
  );
}

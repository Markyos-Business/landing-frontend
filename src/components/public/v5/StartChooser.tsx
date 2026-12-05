"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";

type Card = { lead: string; text: string; type: string };

/* ?type= read on the client: the page is static, and every card renders either way. */
const readType = () => new URLSearchParams(window.location.search).get("type");
const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
};

export function StartChooser({ copy, locale }: { copy: { headline: string; cards: Card[]; hint: string }; locale: Locale }) {
  const preselected = useSyncExternalStore(subscribe, readType, () => null);
  return (
    <section className="mk-section" aria-labelledby="start-h">
      <div className="mk-container flex max-w-3xl flex-col items-center text-center">
        <h1 id="start-h" className="mk-h2 mk-bidi">
          {copy.headline}
        </h1>
        <ul className="mt-10 grid w-full gap-4 sm:grid-cols-3">
          {copy.cards.map((c) => (
            <li key={c.type}>
              <Link
                href={localeHref(locale, `/signup?type=${c.type}`)}
                prefetch={false}
                aria-current={preselected === c.type ? "true" : undefined}
                className={`mk-card mk-card-pad mk-v5-linkcard flex h-full flex-col text-start ${preselected === c.type ? "mk-plan-lit" : ""}`}
              >
                <span className="mk-h3 mk-bidi">{c.lead}</span>
                <span className="mk-bidi mt-2 text-[var(--text-muted)]">{c.text}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mk-bidi mt-6 text-[length:var(--fs-ui)] text-[var(--text-muted)]">{copy.hint}</p>
      </div>
    </section>
  );
}

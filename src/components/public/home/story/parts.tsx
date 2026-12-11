import Link from "next/link";
import type { ReactNode } from "react";
import type { Cta } from "@/content/types";
import type { HomeFeature } from "@/content/home";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";

/*
 * The small pieces every homepage section is built from: a plain muted
 * eyebrow, a lead whose first sentence is set in page ink and the rest muted,
 * a text link, and a row of four features with no boxes.
 *
 * No coloured square before the eyebrow and no arrow after the link: the
 * owner asked for both to go (9 Dec 2026). The `tone` prop is kept so the
 * call sites read the same, and it no longer draws anything.
 */

export type Tone = "violet" | "green" | "blue" | "amber";

export function StoryEyebrow({ children }: { tone?: Tone; children: ReactNode }) {
  return (
    <p className="mk-hs-eyebrow">
      <span className="mk-bidi">{children}</span>
    </p>
  );
}

export function StoryLead({ strong, rest, className = "" }: { strong?: string; rest?: string; className?: string }) {
  return (
    <p className={`mk-hs-lead mk-page-dir ${className}`}>
      {strong ? <strong>{strong}</strong> : null}
      {strong && rest ? " " : null}
      {rest}
    </p>
  );
}

/* A text link inside a sentence: underlined, no arrow. */
export function TextLink({ cta, locale, className = "" }: { cta: Cta; locale: Locale; className?: string }) {
  return (
    <Link href={localeHref(locale, cta.href)} className={`mk-hs-text-link ${className}`}>
      <span className="mk-bidi">{cta.label}</span>
    </Link>
  );
}

export function FeatureRow({ items }: { items: HomeFeature[] }) {
  return (
    <ul className="mk-hs-features">
      {items.map((item) => (
        <li key={item.title}>
          <p className="mk-hs-feature-title mk-bidi">{item.title}</p>
          <p className="mk-hs-feature-body mk-page-dir">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

import type { ReactNode } from "react";
import type { HomeFeature } from "@/content/home";

/*
 * The small pieces every homepage section is built from: a plain muted
 * eyebrow, a lead whose first sentence is set in page ink and the rest muted,
 * and a row of four features.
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

"use client";
import type { Locale } from "@/lib/i18n/locales";

import { ProductScene } from "./ProductScene";
import { useState } from "react";
import type { FeatureScreen, PreviewStep } from "@/content/pages/types";
import styles from "./FeatureGuide.module.css";

export function FeaturePreview({
  screen,
  locale,
}: {
  screen: FeatureScreen;
  locale: Locale;
}) {
  return (
    <div className={styles.preview} role="img" aria-label={screen.alt}>
      <ProductScene locale={locale} name={screen.name} />
    </div>
  );
}

export function FeatureSteps({
  locale,
  items,
  headingId,
}: {
  locale: Locale;
  items: PreviewStep[];
  headingId: string;
}) {
  const [active, setActive] = useState(0);
  const screenId = `${headingId}-preview`;
  const screens = items.flatMap((item) => (item.screen ? [item.screen] : []));
  const current = items[active]?.screen ?? screens[0];
  const interactive = screens.length > 1;
  return (
    <div className={styles.walkthrough}>
      <ol aria-labelledby={headingId} className={styles.steps}>
        {items.map(({ title, body, screen }, index) => {
          const label = (
            <>
              <span className={styles.number} aria-hidden="true">
                0{index + 1}
              </span>
              <span>
                <strong>{title}</strong>
                <span>{body}</span>
              </span>
            </>
          );
          return (
            <li key={title}>
              {interactive && screen ? (
                <button
                  type="button"
                  aria-pressed={current === screen}
                  aria-controls={screenId}
                  onClick={() => setActive(index)}
                >
                  {label}
                </button>
              ) : (
                <div>{label}</div>
              )}
            </li>
          );
        })}
      </ol>
      {current && (
        <div className={styles.canvas} id={screenId} aria-live="polite">
          <FeaturePreview locale={locale} key={current.name} screen={current} />
        </div>
      )}
    </div>
  );
}

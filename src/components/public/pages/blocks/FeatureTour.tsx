"use client";

import { useState } from "react";
import type { PageBlock } from "@/content/pages/types";
import type { Locale } from "@/lib/i18n/locales";
import { CaptureFrame } from "@/components/ui/brand/CaptureFrame";

export function FeatureTour({
  block,
  locale,
  headingId,
}: {
  block: Extract<PageBlock, { kind: "featureTour" }>;
  locale: Locale;
  headingId: string;
}) {
  const [selected, setSelected] = useState(0);
  const panelId = `${headingId}-example`;

  return (
    <>
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mk-h2 mk-bidi" id={headingId}>
          {block.title}
        </h2>
        <p className="mk-body mk-page-dir mt-4 text-[var(--text-muted)]">{block.intro}</p>
      </div>
      <div role="group" aria-labelledby={headingId} className="mt-8 flex flex-wrap justify-center gap-2">
        {block.examples.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-controls={panelId}
            aria-pressed={selected === index}
            className={`mk-btn mk-btn-sm ${selected === index ? "mk-solid" : "mk-outline"}`}
            onClick={() => setSelected(index)}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setSelected(index);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div id={panelId} aria-live="polite" className="mk-hs-card mt-6">
        {block.examples.map((example, index) => (
          <div key={example.label} hidden={selected !== index}>
            <div className="grid items-center gap-6 p-4 sm:p-8 lg:grid-cols-[2fr_3fr] lg:gap-10">
              <div>
                <h3 className="mk-h3 mk-page-dir">{example.title}</h3>
                {example.body.map((line) => (
                  <p key={line} className="mk-body mk-page-dir mt-3 text-[var(--text-muted)]">
                    {line}
                  </p>
                ))}
              </div>
              <div className={example.captureId === "S15" ? "mx-auto w-40" : "min-w-0"}>
                <CaptureFrame captureId={example.captureId} label={example.alt} locale={locale} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

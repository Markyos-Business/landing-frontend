import { ProductScene } from "@/components/public/pages/blocks/ProductScene";
import { capturePanel } from "./CaptureScene";
import { PreviewSurface } from "./PreviewSurface";
import type { Locale } from "@/lib/i18n/locales";

const zarookScenes: Readonly<Record<string, string>> = {
  S01: "discovery-analysis-results",
  S02: "project-brand-summary",
  S03: "nabeeh-draft-review",
  S07: "assets-logo-files",
  S08: "guide-style-cards",
  S09: "strategy-options",
  S10: "analysis-contradiction",
  S11: "guide-editor-canvas",
  S12: "kit-logos",
  S13: "leadership-report",
  S14: "discovery-question-editor",
  S15: "guide-visitor-view",
  S17: "tone-check-result",
  S19: "guide-visitor-view",
  S20: "leadership-links",
  S21: "voice-scale-examples",
  S22: "voice-glossary",
  S23: "strategy-read-mode",
  S24: "assets-logo-files",
  S25: "identity-colors",
  S26: "identity-type-lab",
  S27: "mockup-gallery",
  S28: "mcp-connect",
  S29: "mcp-answer",
};

/* A static, non-draggable illustration of the product. */
export function CaptureFrame({
  captureId,
  label,
  locale,
  hero = false,
}: {
  captureId: string;
  label?: string;
  locale: Locale;
  hero?: boolean;
}) {
  const panel = capturePanel(captureId, locale);
  const scene = zarookScenes[captureId];
  const langSuffix = locale === "ar" ? "AR" : "EN";
  const src = `/screenshots/${captureId}_${langSuffix}.png`;
  return (
    <figure
      className={`mk-capture-frame mk-spot${hero ? " mk-capture-hero" : ""}`}
      data-capture={captureId}
      data-preview={panel || scene ? "scene" : "image"}
    >
      <div
        className="mk-capture-open"
        role="img"
        aria-label={label ?? captureId}
      >
        {panel ? (
          <PreviewSurface name={captureId} panel={panel} locale={locale} />
        ) : scene ? (
          <ProductScene name={scene} locale={locale} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            draggable={false}
            alt={label ?? captureId}
            loading={hero ? "eager" : "lazy"}
            decoding="async"
            className="mk-capture-img"
          />
        )}
      </div>
    </figure>
  );
}

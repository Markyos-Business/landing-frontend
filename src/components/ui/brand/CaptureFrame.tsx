import { capturePanel } from "./CaptureScene";
import { PreviewSurface } from "./PreviewSurface";
import type { Locale } from "@/lib/i18n/locales";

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
  const langSuffix = locale === "ar" ? "AR" : "EN";
  const src = `/screenshots/${captureId}_${langSuffix}.png`;
  return (
    <figure
      className={`mk-capture-frame mk-spot${hero ? " mk-capture-hero" : ""}`}
      data-capture={captureId}
      data-preview={panel ? "scene" : "image"}
    >
      <div
        className="mk-capture-open"
        role="img"
        aria-label={label ?? captureId}
      >
        {panel ? (
          <PreviewSurface name={captureId} panel={panel} locale={locale} />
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

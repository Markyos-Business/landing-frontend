import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n/locales";

/*
 * Product screenshot frame (S01–S29, G1).
 *
 * Renders the locale-matched real product capture from `public/screenshots/`
 * inside a clean obsidian-cobalt bezel with hover spotlight.
 *
 * ── On a phone (19 Dec 2026) ───────────────────────────────────────────────
 *
 * The captures are 3072px desktop screens; at 375px the whole dashboard was
 * too small to read. Below 48rem the frame zooms into where the content is
 * (the sidebar and the empty lower third fall outside), by scaling the image
 * inside a clipping frame: the aspect ratio and the pixels are the
 * original's, nothing is stretched. Most captures put the sidebar on the
 * inline-end edge (right in Arabic, left in English), so the default focus
 * mirrors with the locale; centred compositions zoom on the centre, and the
 * portrait phone capture is left alone.
 *
 * The whole frame links to the full-resolution file, so anyone who needs the
 * rest of the screen can open it and pinch to zoom.
 */

type Focus = "content" | "center" | "none";
const FOCUS: Record<string, Focus> = { S15: "none", S20: "center", S27: "center", S29: "center", G1: "center" };

function focusStyle(focus: Focus, locale: Locale): CSSProperties | undefined {
  if (focus === "none") return undefined;
  if (focus === "center") return { "--cap-x": "50%", "--cap-y": "30%" } as CSSProperties;
  // At 1.5x, an origin at 55% shows 18–85% of the width: everything up to
  // the sidebar, which starts near 85% (mirrored for English).
  return { "--cap-x": locale === "ar" ? "55%" : "45%", "--cap-y": "8%" } as CSSProperties;
}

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
  const langSuffix = locale === "ar" ? "AR" : "EN";
  const src = `/screenshots/${captureId}_${langSuffix}.png`;
  const focus = FOCUS[captureId] ?? "content";
  const open = locale === "ar" ? "افتح الصورة بحجمها الكامل" : "Open the full-size screenshot";

  return (
    <figure
      className={`mk-capture-frame mk-spot${hero ? " mk-capture-hero" : ""}`}
      data-capture={captureId}
      data-focus={focus}
      style={focusStyle(focus, locale)}
    >
      <a href={src} target="_blank" rel="noopener" className="mk-capture-open" title={open}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={label ?? captureId}
          loading={hero ? "eager" : "lazy"}
          decoding="async"
          className="mk-capture-img"
        />
        <span className="mk-capture-zoom mk-bidi" aria-hidden="true">
          {locale === "ar" ? "اضغط للتكبير" : "Tap to enlarge"}
        </span>
        <span className="mk-sr-only">{open}</span>
      </a>
    </figure>
  );
}

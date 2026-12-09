/*
 * The homepage, copy v6, in the reference design's language (direction A).
 *
 * Start-aligned headlines, plain muted eyebrows, product pictures that
 * stand upright and come flat on scroll, edged cards with no shadow, rows of
 * four features with no boxes at all, and one joined pricing panel. Every
 * rule is logical, so the Arabic page is the mirror of the English one
 * without a second rule.
 */

const COBALT = "oklch(0.485 0.291 264.1)";

export const homeStoryStyles = [
  /* ── Shared ─────────────────────────────────────────────────────────── */
  { ".mk-hs-section": {
    "position": "relative",
    "padding-block": "clamp(4.5rem, 9vw, 7.5rem)",
    "border-block-start": "1px solid var(--hairline)",
  } },
  { ".mk-hs-title": {
    "max-inline-size": "19ch",
    "text-wrap": "balance",
  } },
  { ".mk-hs-eyebrow": {
    "display": "inline-flex",
    "align-items": "center",
    "gap": "0.625rem",
    "margin": "0",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "color": "var(--text-muted)",
  } },
  { ".mk-hs-lead": {
    "margin-block-end": "0",
    "max-inline-size": "62ch",
    "font-size": "var(--fs-lead)",
    "line-height": "1.75",
    "color": "var(--text-muted)",
  } },
  { ".mk-hs-lead strong, .mk-hs-aside-line strong": {
    "font-weight": "500",
    "color": "var(--text)",
  } },
  /*
   * The one spacing standard for buttons (10 Dec 2026). Every row of
   * buttons under text uses these, instead of a margin picked per section:
   *   text, then buttons, in a section or hero   2rem     .mk-cta-row
   *   text, then buttons, in a card or aside     1.5rem   .mk-cta-row.mk-cta-row-sm
   *   buttons beside a title (the closing band)  none     .mk-cta-buttons
   *   between two buttons                        0.75rem  all three
   */
  { ".mk-cta-row, .mk-cta-buttons": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "gap": "0.75rem",
  } },
  { ".mk-cta-row": { "margin-block-start": "2rem" } },
  { ".mk-cta-row.mk-cta-row-sm": { "margin-block-start": "1.5rem" } },
  /* A link inside a sentence: underlined, no arrow (9 Dec 2026). */
  { ".mk-hs-text-link": {
    "font-weight": "500",
    "color": "var(--text)",
    "text-decoration-line": "underline",
    "text-decoration-color": "oklch(1 0 0 / 0.3)",
    "text-underline-offset": "0.3em",
    "transition": "color var(--mk-dur-fast) var(--mk-ease), text-decoration-color var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-hs-text-link:hover": { "color": "var(--mk-blue-ink)", "text-decoration-color": "currentColor" } },
  { ".mk-hs-split": {
    "display": "grid",
    "gap": "1.25rem 3rem",
  } },
  { "@media (width >= 56rem)": {
    ".mk-hs-split": {
      "grid-template-columns": "minmax(0, 1.25fr) minmax(0, 1fr)",
      "align-items": "start",
    },
    ".mk-hs-split-low": { "align-items": "end" },
  } },
  { ".mk-hs-split-aside": {
    "display": "flex",
    "flex-direction": "column",
    "align-items": "flex-start",
  } },
  { ".mk-hs-aside-line": {
    "margin": "0",
    "max-inline-size": "48ch",
    "font-size": "var(--fs-body)",
    "line-height": "1.8",
    "color": "var(--text-muted)",
  } },
  { ".mk-hs-card": {
    "position": "relative",
    "overflow": "hidden",
    "border-radius": "16px",
    "background": "oklch(0.18 0.004 286 / 0.6)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "transition": "box-shadow 250ms var(--mk-ease), background-color 250ms var(--mk-ease)",
  } },
  { ".mk-hs-card:hover": {
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 34%, var(--hairline-strong))",
  } },
  { ".mk-hs-card-title": {
    "margin": "0",
    "font-size": "var(--fs-body)",
    "font-weight": "600",
    "color": "var(--text)",
  } },
  { ".mk-hs-card-body": {
    "margin-block": "0.5rem 0",
    "font-size": "var(--fs-ui)",
    "line-height": "1.7",
    "color": "var(--text-muted)",
  } },
  { ".mk-hs-inset": {
    "margin-block-start": "1.5rem",
    "padding": "1rem",
    "border-radius": "12px",
    "background": "var(--canvas)",
    "box-shadow": "inset 0 0 0 1px var(--hairline)",
  } },
  { ".mk-hs-features": {
    "display": "grid",
    "grid-template-columns": "repeat(auto-fit, minmax(13rem, 1fr))",
    "gap": "1.75rem 2rem",
    "margin-block-start": "clamp(2.5rem, 5vw, 3.75rem)",
    "padding": "0",
    "list-style": "none",
  } },
  { ".mk-hs-feature-title": {
    "margin": "0",
    "font-size": "var(--fs-ui)",
    "font-weight": "600",
    "color": "var(--text)",
  } },
  { ".mk-hs-feature-body": {
    "margin-block": "0.375rem 0",
    "font-size": "var(--fs-ui)",
    "line-height": "1.65",
    "color": "var(--text-muted)",
  } },
  { ".mk-hs-pair": {
    "display": "grid",
    "gap": "1rem",
    "margin-block-start": "clamp(2.5rem, 5vw, 3.5rem)",
  } },
  { "@media (width >= 48rem)": {
    ".mk-hs-pair": { "grid-template-columns": "repeat(2, minmax(0, 1fr))" },
  } },
  { ".mk-hs-pair-card": {
    "padding": "1.75rem",
  } },

  /* ── 1. Hero ────────────────────────────────────────────────────────── */
  { ".mk-hs-hero": {
    "position": "relative",
    "overflow": "clip",
    "padding-block": "clamp(4rem, 9vw, 7.5rem) 0",
  } },
  /* The resources' hero (IndexHero): the homepage's ground on a shorter
     section, so the shader fades out under the lead or the search field. */
  { ".mk-index-hero": {
    "position": "relative",
    "overflow": "clip",
    "padding-block": "clamp(3.5rem, 8vw, 6rem) clamp(3rem, 6vw, 4.5rem)",
  } },
  { ".mk-hs-hero-glow": {
    "position": "absolute",
    "inset-block-start": "-30%",
    "inset-inline": "10% 25%",
    "block-size": "80%",
    "background": `radial-gradient(closest-side, color-mix(in oklab, ${COBALT} 55%, transparent), transparent 75%)`,
    "opacity": "0.75",
    "pointer-events": "none",
  } },
  /* The shader background (HeroShader.tsx). It fades in after its first
     frame and fades out into the page under the product shot. */
  { ".mk-hs-hero-shader": {
    "position": "absolute",
    "inset": "0",
    "display": "block",
    "inline-size": "100%",
    "block-size": "100%",
    "opacity": "0",
    "transition": "opacity 1.2s var(--mk-ease)",
    "mask-image": "linear-gradient(to bottom, #000 45%, transparent 85%)",
    "pointer-events": "none",
  } },
  { ".mk-hs-hero-shader[data-ready=\"true\"]": { "opacity": "1" } },
  { "@media print": { ".mk-hs-hero-shader": { "display": "none" } } },
  /* More air between the two lines than display type usually gets: at 1.1
     the Arabic ascenders and descenders touched (9 Dec 2026). */
  { ".mk-hs-hero-title": {
    "font-size": "clamp(2.5rem, 6vw, 4.5rem)",
    "line-height": "1.22",
  } },
  { "[dir=\"rtl\"] .mk-hs-hero-title": { "line-height": "1.45" } },
  { ".mk-hs-hero-line": {
    "margin-block": "1.5rem 0",
    "max-inline-size": "58ch",
    "font-size": "var(--fs-lead)",
    "line-height": "1.8",
    /* secondary, not muted: the line sits on the shader's blue light */
    "color": "var(--text-secondary)",
  } },
  { ".mk-hs-hero-stage": {
    "position": "relative",
    "margin-block-start": "clamp(3rem, 6vw, 4.5rem)",
    "block-size": "clamp(22rem, 46vw, 36rem)",
    "perspective": "2200px",
    "mask-image": "linear-gradient(to bottom, #000 62%, transparent 100%)",
    "pointer-events": "none",
  } },
  { ".mk-hs-app": {
    "position": "absolute",
    "inset-block-start": "0",
    "inset-inline": "0",
    "margin-inline": "auto",
    "inline-size": "min(1240px, 94vw)",
    "display": "grid",
    "grid-template-columns": "13rem 19rem minmax(0, 1fr)",
    "min-block-size": "34rem",
    "border-radius": "18px",
    "background": "oklch(0.17 0.004 286)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong), 0 60px 120px -40px oklch(0 0 0 / 0.9)",
    "font-size": "0.8125rem",
    "color": "var(--text-secondary)",
    "transform-origin": "50% 100%",
  } },
  { "@media (width < 48rem)": {
    ".mk-hs-app": { "grid-template-columns": "11rem 15rem minmax(0, 1fr)", "inline-size": "56rem", "margin-inline": "-4rem" },
  } },
  { ".mk-hs-app-side": {
    "padding": "1.25rem 0.75rem",
    "border-inline-end": "1px solid var(--hairline)",
  } },
  { ".mk-hs-app-studio": {
    "display": "flex",
    "align-items": "center",
    "gap": "0.625rem",
    "margin": "0 0.5rem 1rem",
    "font-weight": "600",
    "color": "var(--text)",
  } },
  { ".mk-hs-app-avatar": {
    "inline-size": "18px",
    "block-size": "18px",
    "border-radius": "5px",
    "background": "oklch(0.42 0.06 160)",
  } },
  { ".mk-hs-app-nav": {
    "display": "grid",
    "gap": "0.125rem",
    "margin": "0",
    "padding": "0",
    "list-style": "none",
  } },
  { ".mk-hs-app-nav li": {
    "padding": "0.5rem 0.75rem",
    "border-radius": "8px",
  } },
  { ".mk-hs-app-nav li[data-active=\"true\"]": {
    "background": "oklch(1 0 0 / 0.06)",
    "color": "var(--text)",
  } },
  { ".mk-hs-app-label": {
    "margin": "1.5rem 0.75rem 0.5rem",
    "font-size": "0.75rem",
    "color": "var(--text-faint)",
  } },
  { ".mk-hs-app-stages": {
    "padding": "1.25rem 0.75rem",
    "border-inline-end": "1px solid var(--hairline)",
  } },
  { ".mk-hs-app-stages .mk-hs-app-label": { "margin-block-start": "0" } },
  { ".mk-hs-app-stages ul": {
    "display": "grid",
    "gap": "0.25rem",
    "margin": "0",
    "padding": "0",
    "list-style": "none",
  } },
  { ".mk-hs-app-stages li": {
    "display": "flex",
    "align-items": "center",
    "gap": "0.75rem",
    "padding": "0.625rem 0.75rem",
    "border-radius": "8px",
  } },
  { ".mk-hs-app-stages li[data-state=\"now\"]": {
    "background": `color-mix(in oklab, ${COBALT} 28%, transparent)`,
    "box-shadow": `inset 0 0 0 1px color-mix(in oklab, ${COBALT} 60%, transparent)`,
    "color": "var(--text)",
  } },
  { ".mk-hs-app-ring": {
    "flex": "none",
    "inline-size": "14px",
    "block-size": "14px",
    "border-radius": "999px",
    "border": "1.5px dashed var(--text-faint)",
  } },
  { ".mk-hs-app-stages li[data-state=\"done\"] .mk-hs-app-ring": {
    "border": "1.5px solid var(--mk-state-approved)",
  } },
  { ".mk-hs-app-stages li[data-state=\"now\"] .mk-hs-app-ring": {
    "border": "1.5px solid var(--mk-blue-ink)",
  } },
  { ".mk-hs-app-stage-name": { "flex": "1 1 auto" } },
  { ".mk-hs-app-stage-state": {
    "font-size": "0.75rem",
    "color": "var(--text-faint)",
  } },
  { ".mk-hs-app-stages li[data-state=\"now\"] .mk-hs-app-stage-state": { "color": "var(--mk-blue-ink)" } },
  { ".mk-hs-app-panel": {
    "padding": "2rem 2.25rem",
  } },
  { ".mk-hs-app-panel-title": {
    "margin": "0",
    "font-size": "1.25rem",
    "font-weight": "600",
    "color": "var(--text)",
  } },
  { ".mk-hs-app-panel-body": {
    "margin-block": "0.5rem 1.25rem",
    "line-height": "1.7",
  } },
  { ".mk-hs-app-nabeeh": {
    "padding": "0.875rem 1rem",
    "border-radius": "12px",
    "background": `color-mix(in oklab, ${COBALT} 20%, transparent)`,
    "box-shadow": `inset 0 0 0 1px color-mix(in oklab, ${COBALT} 55%, transparent)`,
    "line-height": "1.7",
    "color": "var(--text)",
  } },
  { ".mk-hs-app-nabeeh p": { "margin": "0" } },
  { ".mk-hs-app-nabeeh b": { "font-weight": "600", "color": "var(--mk-blue-ink)" } },
  { ".mk-hs-app-actions": {
    "display": "flex",
    "gap": "0.5rem",
    "margin-block-start": "0.875rem",
  } },
  { ".mk-hs-app-actions span": {
    "padding": "0.375rem 0.75rem",
    "border-radius": "8px",
    "background": "oklch(1 0 0 / 0.06)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "color": "var(--text)",
  } },

  /* ── 2. Who it's for ────────────────────────────────────────────────── */
  { ".mk-hs-who-grid": {
    "display": "grid",
    "gap": "1rem",
    "margin": "clamp(2.5rem, 5vw, 3.5rem) 0 0",
    "padding": "0",
    "list-style": "none",
  } },
  { "@media (width >= 48rem)": {
    ".mk-hs-who-grid": { "grid-template-columns": "repeat(3, minmax(0, 1fr))" },
  } },
  { ".mk-hs-who-card": {
    "display": "flex",
    "flex-direction": "column",
    "justify-content": "space-between",
    "min-block-size": "19rem",
    "padding": "1.5rem",
  } },
  { ".mk-hs-who-picture": {
    "display": "grid",
    "place-items": "center",
    "flex": "1 1 auto",
    "min-block-size": "11rem",
  } },
  /* Stacked on a phone, three 19rem cards were a screen and a half of
     pictures; they are shorter there. */
  { "@media (width < 48rem)": {
    ".mk-hs-who-card": { "min-block-size": "14rem" },
    ".mk-hs-who-picture": { "min-block-size": "8rem" },
  } },
  { ".mk-hs-who-line": {
    "margin": "0",
    "font-size": "var(--fs-body)",
    "font-weight": "600",
    "color": "var(--text)",
  } },
  /* Two languages: two pages, each in its own direction (10 Dec 2026). */
  { ".mk-hs-langs": {
    "display": "flex",
    "align-items": "flex-start",
    "gap": "0.75rem",
  } },
  { ".mk-hs-lang": {
    "display": "grid",
    "align-content": "start",
    "gap": "7px",
    "inline-size": "84px",
    "block-size": "104px",
    "padding": "12px",
    "border-radius": "10px",
    "background": "oklch(0.2 0.004 286)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "transition": "translate 400ms var(--mk-ease)",
  } },
  { ".mk-hs-lang:first-child": { "translate": "0 -8px" } },
  { ".mk-hs-lang:last-child": { "translate": "0 8px" } },
  { ".mk-hs-who-card:hover .mk-hs-lang:first-child": { "translate": "0 -14px" } },
  { ".mk-hs-who-card:hover .mk-hs-lang:last-child": { "translate": "0 14px" } },
  { ".mk-hs-lang b": {
    "margin-block-end": "4px",
    "font-size": "1rem",
    "font-weight": "600",
    "line-height": "1.2",
    "color": "var(--text)",
  } },
  { ".mk-hs-lang i": {
    "display": "block",
    "block-size": "4px",
    "border-radius": "2px",
    "background": "oklch(1 0 0 / 0.18)",
  } },
  { ".mk-hs-lang i[data-short=\"true\"]": { "inline-size": "60%" } },
  /* The road from the first question to the handoff, in the reading
     direction: a dashed track, a blue line that runs along it when the
     section arrives, and the handoff lit at the end. */
  { ".mk-hs-journey": {
    "position": "relative",
    "inline-size": "min(220px, 100%)",
    "block-size": "48px",
  } },
  { ".mk-hs-journey-track, .mk-hs-journey-fill": {
    "position": "absolute",
    "inset-inline": "17px",
    "inset-block-start": "50%",
  } },
  { ".mk-hs-journey-track": { "border-block-start": "1px dashed oklch(1 0 0 / 0.25)" } },
  { ".mk-hs-journey-fill": {
    "block-size": "2px",
    "margin-block-start": "-0.5px",
    "background": "oklch(0.62 0.2 262)",
    "box-shadow": "0 0 10px oklch(0.62 0.2 262 / 0.7)",
    "transform-origin": "0% 50%",
  } },
  { "[dir=\"rtl\"] .mk-hs-journey-fill": { "transform-origin": "100% 50%" } },
  { "html[data-motion-ready=\"true\"] [data-reveal] .mk-hs-journey-fill": {
    "scale": "0 1",
    "transition": "scale 1400ms var(--mk-ease) 500ms",
  } },
  { "html[data-motion-ready=\"true\"] [data-reveal][data-revealed=\"true\"] .mk-hs-journey-fill": { "scale": "1 1" } },
  { ".mk-hs-journey-node": {
    "position": "absolute",
    "inset-block-start": "50%",
    "inline-size": "10px",
    "block-size": "10px",
    "margin-block-start": "-5px",
    "margin-inline-start": "-5px",
    "border-radius": "999px",
    "border": "1px solid oklch(1 0 0 / 0.7)",
    "background": "oklch(0.17 0.004 286)",
  } },
  { ".mk-hs-journey-node[data-at=\"1\"]": { "inset-inline-start": "38%" } },
  { ".mk-hs-journey-node[data-at=\"2\"]": { "inset-inline-start": "62%" } },
  { ".mk-hs-journey-end": {
    "display": "grid",
    "place-items": "center",
    "inline-size": "34px",
    "block-size": "34px",
    "margin": "-17px 0 0",
    "border": "0",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "background": "oklch(0.2 0.004 286)",
    "color": "var(--text-secondary)",
  } },
  { ".mk-hs-journey-end[data-at=\"start\"]": { "inset-inline-start": "0" } },
  { ".mk-hs-journey-end[data-at=\"end\"]": {
    "inset-inline-end": "0",
    "background": "oklch(0.62 0.2 262)",
    "box-shadow": "0 0 0 4px oklch(0.62 0.2 262 / 0.2), 0 0 18px oklch(0.62 0.2 262 / 0.8)",
    "color": "oklch(1 0 0)",
    "animation": "mk-hs-pulse 2.6s ease-in-out infinite",
  } },
  { "@keyframes mk-hs-pulse": {
    "0%, 100%": { "box-shadow": "0 0 0 4px oklch(0.62 0.2 262 / 0.2), 0 0 18px oklch(0.62 0.2 262 / 0.8)" },
    "50%": { "box-shadow": "0 0 0 8px oklch(0.62 0.2 262 / 0.08), 0 0 26px oklch(0.62 0.2 262 / 0.9)" },
  } },
  { ".mk-hs-who-nabeeh": {
    "transition": "translate 400ms var(--mk-ease), rotate 400ms var(--mk-ease)",
    "rotate": "-6deg",
  } },
  { ".mk-hs-who-card:hover .mk-hs-who-nabeeh": { "translate": "0 -6px", "rotate": "0deg" } },

  /* ── 3. Discover: the timeline ──────────────────────────────────────── */
  { ".mk-hs-timeline-wrap": {
    "margin-block-start": "clamp(3rem, 6vw, 4.5rem)",
    "perspective": "1600px",
    "overflow": "hidden",
    "padding-block": "1.5rem",
  } },
  { ".mk-hs-timeline": {
    "position": "relative",
    "transform": "rotateX(14deg) rotateZ(4deg)",
    "font-size": "0.8125rem",
  } },
  { "[dir=\"rtl\"] .mk-hs-timeline": { "transform": "rotateX(14deg) rotateZ(-4deg)" } },
  { ".mk-hs-weeks": {
    "display": "grid",
    "grid-template-columns": "repeat(5, minmax(0, 1fr))",
    "margin": "0",
    "padding": "0 0 0.625rem",
    "list-style": "none",
    "border-block-end": "1px solid var(--hairline-strong)",
    "color": "var(--text-faint)",
  } },
  { ".mk-hs-weeks li": { "padding-inline-start": "0.25rem" } },
  { ".mk-hs-bars": {
    "position": "relative",
    "block-size": "11rem",
  } },
  { ".mk-hs-bar": {
    "position": "absolute",
    "display": "flex",
    "align-items": "center",
    "block-size": "2.25rem",
    "padding-inline": "1rem",
    "border-radius": "8px",
    "color": "var(--text)",
    "white-space": "nowrap",
  } },
  { ".mk-hs-bar[data-bar=\"1\"]": {
    "inset-block-start": "1rem",
    "inset-inline": "1% 70%",
    "background": "oklch(0.72 0.17 295 / 0.16)",
    "box-shadow": "inset 0 0 0 1px oklch(0.72 0.17 295 / 0.45)",
  } },
  { ".mk-hs-bar[data-bar=\"2\"]": {
    "inset-block-start": "4.5rem",
    "inset-inline": "24% 48%",
    "background": "oklch(0.84 0.16 85 / 0.14)",
    "box-shadow": "inset 0 0 0 1px oklch(0.84 0.16 85 / 0.45)",
  } },
  { ".mk-hs-bar[data-bar=\"3\"]": {
    "inset-block-start": "8rem",
    "inset-inline": "44% 12%",
    "background": `color-mix(in oklab, ${COBALT} 24%, transparent)`,
    "box-shadow": `inset 0 0 0 1px color-mix(in oklab, ${COBALT} 70%, transparent)`,
  } },
  /* On a phone the bars are too short for their labels at the desktop
     spans, so each one gets three fifths of the row, still overlapping in
     sequence (10 Dec 2026). */
  { "@media (width < 40rem)": {
    ".mk-hs-timeline": { "font-size": "0.75rem" },
    ".mk-hs-bar": { "padding-inline": "0.75rem" },
    ".mk-hs-bar[data-bar=\"1\"]": { "inset-inline": "0% 40%" },
    ".mk-hs-bar[data-bar=\"2\"]": { "inset-inline": "20% 20%" },
    ".mk-hs-bar[data-bar=\"3\"]": { "inset-inline": "40% 0%" },
  } },
  { ".mk-hs-today": {
    "position": "absolute",
    "inset-block": "-1.25rem 0",
    "inset-inline-start": "60%",
    "inline-size": "2px",
    "background": "oklch(0.62 0.2 262)",
    "box-shadow": "0 0 14px oklch(0.62 0.2 262 / 0.9)",
  } },
  { "html[data-motion-ready=\"true\"] [data-reveal] .mk-hs-bar": {
    "clip-path": "inset(0 100% 0 0)",
    "transition": "clip-path 900ms var(--mk-ease)",
  } },
  { "html[data-motion-ready=\"true\"] [dir=\"rtl\"] [data-reveal] .mk-hs-bar, html[data-motion-ready=\"true\"][dir=\"rtl\"] [data-reveal] .mk-hs-bar": {
    "clip-path": "inset(0 0 0 100%)",
  } },
  { "html[data-motion-ready=\"true\"] [data-reveal][data-revealed=\"true\"] .mk-hs-bar": {
    "clip-path": "inset(0 0 0 0)",
  } },
  { "html[data-motion-ready=\"true\"] [data-reveal] .mk-hs-bar[data-bar=\"2\"]": { "transition-delay": "250ms" } },
  { "html[data-motion-ready=\"true\"] [data-reveal] .mk-hs-bar[data-bar=\"3\"]": { "transition-delay": "500ms" } },
  /*
   * The same motion everywhere (10 Dec 2026). The owner liked how the
   * timeline's bars draw in, one after another from the reading edge, and
   * asked for every section to move that way. So the cards, rows and columns
   * of each revealed section are uncovered the same way, 120ms apart.
   *
   * The clip runs 12px past the box so a focus ring or a hover edge is not
   * cut once it has finished. Nothing hides without script or under reduced
   * motion: `data-motion-ready` is only set when motion is allowed.
   */
  { "html[data-motion-ready=\"true\"] [data-reveal] :is(.mk-hs-who-grid, .mk-hs-pair, .mk-hs-works-list, .mk-hs-features, .mk-hs-plans, .mk-hs-faq-list, .mk-wipe-seq) > *": {
    "clip-path": "inset(-12px 100% -12px -12px)",
    "transition": "clip-path 900ms var(--mk-ease)",
  } },
  { "html[data-motion-ready=\"true\"][dir=\"rtl\"] [data-reveal] :is(.mk-hs-who-grid, .mk-hs-pair, .mk-hs-works-list, .mk-hs-features, .mk-hs-plans, .mk-hs-faq-list, .mk-wipe-seq) > *, html[data-motion-ready=\"true\"] [dir=\"rtl\"] [data-reveal] :is(.mk-hs-who-grid, .mk-hs-pair, .mk-hs-works-list, .mk-hs-features, .mk-hs-plans, .mk-hs-faq-list, .mk-wipe-seq) > *": {
    "clip-path": "inset(-12px -12px -12px 100%)",
  } },
  { "html[data-motion-ready=\"true\"] [data-reveal][data-revealed=\"true\"] :is(.mk-hs-who-grid, .mk-hs-pair, .mk-hs-works-list, .mk-hs-features, .mk-hs-plans, .mk-hs-faq-list, .mk-wipe-seq) > *": {
    "clip-path": "inset(-12px -12px -12px -12px)",
  } },
  ...[2, 3, 4, 5, 6, 7, 8].map((n) => ({
    [`html[data-motion-ready="true"] [data-reveal] :is(.mk-hs-who-grid, .mk-hs-pair, .mk-hs-works-list, .mk-hs-features, .mk-hs-plans, .mk-hs-faq-list, .mk-wipe-seq) > :nth-child(${n})`]: {
      "transition-delay": `${(n - 1) * 120}ms`,
    },
  })),
  { "html[data-motion-ready=\"true\"] [data-reveal] :is(.mk-hs-who-grid, .mk-hs-pair, .mk-hs-works-list, .mk-hs-features, .mk-hs-plans, .mk-hs-faq-list, .mk-wipe-seq) > :nth-child(n + 9)": {
    "transition-delay": "960ms",
  } },
  { "@media print": {
    ":is(.mk-hs-who-grid, .mk-hs-pair, .mk-hs-works-list, .mk-hs-features, .mk-hs-plans, .mk-hs-faq-list, .mk-wipe-seq) > *": { "clip-path": "none !important" },
  } },
  { ".mk-hs-report": {
    "display": "grid",
    "gap": "0.875rem",
    "list-style": "none",
    "font-size": "var(--fs-ui)",
    "color": "var(--text-secondary)",
  } },
  { ".mk-hs-report li": {
    "display": "flex",
    "align-items": "center",
    "gap": "0.75rem",
  } },
  { ".mk-hs-report li + li": {
    "padding-block-start": "0.875rem",
    "border-block-start": "1px solid var(--hairline)",
  } },
  { ".mk-hs-cells": {
    "display": "grid",
    "grid-template-columns": "repeat(2, minmax(0, 1fr))",
    "gap": "0.5rem",
  } },
  { ".mk-hs-cell": {
    "display": "grid",
    "gap": "0.25rem",
    "padding": "0.75rem 0.875rem",
    "border-radius": "8px",
    "background": "oklch(1 0 0 / 0.05)",
  } },
  { ".mk-hs-cell span": { "font-size": "0.75rem", "color": "var(--text-faint)" } },
  { ".mk-hs-cell b": { "font-size": "var(--fs-ui)", "font-weight": "500", "color": "var(--text)" } },

  /* ── 4. Build: the guideline site ───────────────────────────────────── */
  { ".mk-hs-guide-wrap": {
    "display": "grid",
    "place-items": "center",
    "margin-block-start": "clamp(2.5rem, 5vw, 3.5rem)",
    "block-size": "clamp(16rem, 32vw, 24rem)",
    "perspective": "1600px",
    "overflow": "hidden",
  } },
  { ".mk-hs-guide": {
    "position": "relative",
    "inline-size": "min(40rem, 88%)",
    "aspect-ratio": "16 / 7",
    "transform": "rotateX(48deg) rotateZ(10deg)",
    "transform-style": "preserve-3d",
  } },
  { "[dir=\"rtl\"] .mk-hs-guide": { "transform": "rotateX(48deg) rotateZ(-10deg)" } },
  { ".mk-hs-guide-sheet": {
    "position": "absolute",
    "inset": "0",
    "border-radius": "18px",
    "background": "oklch(0.18 0.004 286)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong), 0 40px 80px -30px oklch(0 0 0 / 0.9)",
    "transition": "translate 600ms var(--mk-ease)",
  } },
  { ".mk-hs-guide-sheet-3": { "translate": "0 -3.5rem", "opacity": "0.4" } },
  { ".mk-hs-guide-sheet-2": { "translate": "0 -1.75rem", "opacity": "0.7" } },
  { ".mk-hs-guide-wrap:hover .mk-hs-guide-sheet-3": { "translate": "0 -5rem" } },
  { ".mk-hs-guide-wrap:hover .mk-hs-guide-sheet-2": { "translate": "0 -2.5rem" } },
  { ".mk-hs-guide-front": {
    "display": "grid",
    "align-content": "center",
    "gap": "1rem",
    "padding": "1.75rem 2rem",
  } },
  { ".mk-hs-guide-domain": {
    "margin": "0",
    "font-size": "0.875rem",
    "color": "var(--text-secondary)",
    /* The start edge, like a site's own header: on the end edge the Arabic
       sheet read backwards, address first on the left and the section names
       starting on the right (10 Dec 2026). */
    "justify-self": "start",
  } },
  { ".mk-hs-guide-swatches": {
    "display": "grid",
    "grid-template-columns": "repeat(4, minmax(0, 1fr))",
    "gap": "0.875rem",
  } },
  { ".mk-hs-guide-swatches span": {
    "aspect-ratio": "16 / 10",
    "border-radius": "12px",
  } },
  { ".mk-hs-guide-swatches [data-swatch=\"1\"]": { "background": "oklch(0.36 0.05 160)" } },
  { ".mk-hs-guide-swatches [data-swatch=\"2\"]": { "background": "oklch(0.75 0.09 80)" } },
  { ".mk-hs-guide-swatches [data-swatch=\"3\"]": { "background": "oklch(0.96 0.01 85)" } },
  { ".mk-hs-guide-swatches [data-swatch=\"4\"]": { "background": "oklch(0.34 0.04 50)" } },
  { ".mk-hs-guide-tabs": {
    "margin": "0",
    "font-size": "0.8125rem",
    "color": "var(--text-faint)",
    "white-space": "pre",
  } },
  { ".mk-hs-guide-badge": {
    "position": "absolute",
    "inset-block-end": "1.5rem",
    "inset-inline-end": "2rem",
    "padding": "0.25rem 0.625rem",
    "border-radius": "6px",
    "background": "var(--mk-state-approved-soft, oklch(0.78 0.17 155 / 0.14))",
    "color": "oklch(0.8 0.15 155)",
    "font-size": "0.75rem",
  } },
  /* On a phone the sheet is a third the width, so it tilts less, keeps a
     taller shape, and the badge sits in the top corner opposite the address
     instead of on top of the section names (10 Dec 2026). */
  { "@media (width < 40rem)": {
    ".mk-hs-guide": { "inline-size": "94%", "aspect-ratio": "4 / 3", "transform": "rotateX(36deg) rotateZ(6deg)" },
    "[dir=\"rtl\"] .mk-hs-guide": { "transform": "rotateX(36deg) rotateZ(-6deg)" },
    ".mk-hs-guide-front": { "gap": "0.75rem", "padding": "1.25rem" },
    ".mk-hs-guide-swatches": { "gap": "0.5rem" },
    ".mk-hs-guide-swatches span": { "border-radius": "8px" },
    ".mk-hs-guide-tabs": { "font-size": "0.75rem", "white-space": "normal" },
    ".mk-hs-guide-badge": { "inset-block": "1.25rem auto", "inset-inline": "auto 1.25rem" },
  } },

  /* ── 5. Nabeeh: where it works ──────────────────────────────────────── */
  { ".mk-hs-works": {
    "max-inline-size": "42rem",
    "margin": "clamp(2.5rem, 5vw, 3.5rem) auto 0",
    "padding": "1rem 0.625rem 0.625rem",
    "border-radius": "16px",
    "background": "oklch(0.17 0.004 286)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong), 0 40px 90px -40px oklch(0 0 0 / 0.9)",
  } },
  { ".mk-hs-works-label": {
    "margin": "0 0.875rem 0.75rem",
    "font-size": "var(--fs-ui)",
    "color": "var(--text-faint)",
  } },
  { ".mk-hs-works-list": {
    "display": "grid",
    "gap": "0.125rem",
    "margin": "0",
    "padding": "0",
    "list-style": "none",
  } },
  { ".mk-hs-works-row": {
    "display": "flex",
    "align-items": "center",
    "gap": "0.625rem",
    "padding": "0.75rem 0.875rem",
    "border-radius": "10px",
    "font-size": "var(--fs-ui)",
    "transition": "background-color 200ms var(--mk-ease)",
  } },
  { ".mk-hs-works-mark": {
    "display": "inline-flex",
    "inline-size": "20px",
    "opacity": "0",
    "scale": "0.6",
    "transition": "opacity 200ms var(--mk-ease), scale 260ms var(--mk-ease)",
  } },
  { ".mk-hs-works-name": {
    "font-weight": "500",
    "color": "var(--text)",
  } },
  { ".mk-hs-works-tag": {
    "padding": "0.125rem 0.5rem",
    "border-radius": "6px",
    "background": "oklch(1 0 0 / 0.06)",
    "font-size": "0.75rem",
    "color": "var(--text-muted)",
  } },
  { ".mk-hs-works-does": {
    "margin-inline-start": "auto",
    "color": "var(--text-faint)",
    "text-align": "end",
  } },
  /* Lit: the first row at rest, then whichever row is under the pointer or
     the focus, and only that one. */
  { ".mk-hs-works-row[data-first=\"true\"], .mk-hs-works-row:hover, .mk-hs-works-row:focus-visible": {
    "background": "oklch(1 0 0 / 0.06)",
  } },
  { ".mk-hs-works-row[data-first=\"true\"] .mk-hs-works-mark, .mk-hs-works-row:hover .mk-hs-works-mark, .mk-hs-works-row:focus-visible .mk-hs-works-mark": {
    "opacity": "1",
    "scale": "1",
  } },
  { ".mk-hs-works-row:hover .mk-hs-works-does, .mk-hs-works-row[data-first=\"true\"] .mk-hs-works-does": {
    "color": "var(--text-muted)",
  } },
  { ".mk-hs-works-list:has(.mk-hs-works-row:hover, .mk-hs-works-row:focus-visible) .mk-hs-works-row[data-first=\"true\"]:not(:hover, :focus-visible)": {
    "background": "transparent",
  } },
  { ".mk-hs-works-list:has(.mk-hs-works-row:hover, .mk-hs-works-row:focus-visible) .mk-hs-works-row[data-first=\"true\"]:not(:hover, :focus-visible) .mk-hs-works-mark": {
    "opacity": "0",
    "scale": "0.6",
  } },
  { "@media (width < 40rem)": {
    ".mk-hs-works-row": { "flex-wrap": "wrap" },
    ".mk-hs-works-does": { "flex-basis": "100%", "margin-inline-start": "1.875rem", "text-align": "start" },
  } },

  /* ── 6. Pricing ─────────────────────────────────────────────────────── */
  { ".mk-hs-plans": {
    "display": "grid",
    "margin-block-start": "clamp(2rem, 4vw, 3rem)",
    "border-radius": "18px",
    "overflow": "hidden",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
  } },
  { "@media (width >= 48rem)": {
    ".mk-hs-plans": { "grid-template-columns": "repeat(3, minmax(0, 1fr))" },
    ".mk-hs-plan + .mk-hs-plan": { "border-inline-start": "1px solid var(--hairline-strong)" },
  } },
  { "@media (width < 48rem)": {
    ".mk-hs-plan + .mk-hs-plan": { "border-block-start": "1px solid var(--hairline-strong)" },
  } },
  { ".mk-hs-plan": {
    "display": "flex",
    "flex-direction": "column",
    "gap": "1rem",
    "padding": "1.75rem",
  } },
  { ".mk-hs-plan[data-lit=\"true\"]": {
    "background": `linear-gradient(to bottom, color-mix(in oklab, ${COBALT} 26%, transparent), color-mix(in oklab, ${COBALT} 6%, transparent))`,
  } },
  { ".mk-hs-plan-name": {
    "margin": "0",
    "font-size": "var(--fs-body)",
    "font-weight": "600",
    "color": "var(--text)",
  } },
  { ".mk-hs-plan-tag": {
    "font-size": "0.75rem",
    "color": "var(--mk-blue-ink)",
  } },
  { ".mk-hs-plan-price": {
    "display": "flex",
    "align-items": "baseline",
    "gap": "0.5rem",
    "margin": "0",
  } },
  { ".mk-hs-plan-price b": {
    "font-size": "clamp(2.25rem, 4vw, 2.75rem)",
    "font-weight": "600",
    "letter-spacing": "-0.03em",
    "color": "var(--text)",
  } },
  { ".mk-hs-plan-price span": { "font-size": "var(--fs-ui)", "color": "var(--text-muted)" } },
  { ".mk-hs-plan-line": {
    "margin": "0",
    "font-size": "var(--fs-ui)",
    "line-height": "1.7",
    "color": "var(--text-muted)",
    "min-block-size": "3.4em",
  } },
  /* The two-line floor only lines the buttons up across columns; stacked,
     it left a one-line plan with an empty line above its button. */
  { "@media (width < 48rem)": { ".mk-hs-plan-line": { "min-block-size": "0" } } },
  { ".mk-hs-free": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "gap": "0.25rem 0.75rem",
    "margin-block": "1.75rem 0",
    "font-size": "var(--fs-ui)",
    "color": "var(--text-muted)",
  } },

  /* ── 8. Questions ───────────────────────────────────────────────────── */
  { ".mk-hs-faq": {
    "display": "grid",
    "gap": "2rem 4rem",
  } },
  { "@media (width >= 56rem)": {
    ".mk-hs-faq": { "grid-template-columns": "minmax(0, 0.8fr) minmax(0, 1.4fr)", "align-items": "start" },
  } },
  { ".mk-hs-faq-list": { "border-block-start": "1px solid var(--hairline-strong)" } },
  { ".mk-hs-faq-item": { "border-block-end": "1px solid var(--hairline)" } },
  { ".mk-hs-faq-item summary": {
    "display": "flex",
    "align-items": "center",
    "justify-content": "space-between",
    "gap": "1rem",
    "padding-block": "1.125rem",
    "list-style": "none",
    "cursor": "pointer",
    "font-weight": "500",
    "color": "var(--text)",
  } },
  { ".mk-hs-faq-item summary::-webkit-details-marker": { "display": "none" } },
  { ".mk-hs-faq-icon": {
    "flex": "none",
    "color": "var(--text-muted)",
    "transition": "rotate 220ms var(--mk-ease)",
  } },
  { ".mk-hs-faq-item[open] .mk-hs-faq-icon": { "rotate": "45deg", "color": "var(--mk-blue-ink)" } },
  { ".mk-hs-faq-item p": {
    "margin": "0",
    "padding-block-end": "1.125rem",
    "font-size": "var(--fs-ui)",
    "line-height": "1.75",
    "color": "var(--text-muted)",
  } },

  /* ── 7. The last call ───────────────────────────────────────────────── */
  { ".mk-hs-final": {
    "position": "relative",
    "overflow": "clip",
    "padding-block": "clamp(4rem, 8vw, 6rem) clamp(7rem, 12vw, 10rem)",
    "border-block-start": "1px solid var(--hairline)",
  } },
  { ".mk-hs-final-glow": {
    "position": "absolute",
    "inset-block-end": "-55%",
    "inset-inline": "10%",
    "block-size": "100%",
    "background": `radial-gradient(closest-side, color-mix(in oklab, ${COBALT} 60%, transparent), transparent 80%)`,
    "pointer-events": "none",
  } },
  { ".mk-hs-final-title": {
    "margin": "0",
    "font-size": "clamp(2rem, 4.4vw, 3.5rem)",
  } },


  /* ── Page heroes (content/pages): start-aligned, with the product tilted
     under them as on the homepage ────────────────────────────────────── */
  { ".mk-page-hero-title": {
    "font-size": "clamp(2.25rem, 5vw, 3.75rem)",
    "line-height": "1.22",
    "text-wrap": "balance",
  } },
  { "[dir=\"rtl\"] .mk-page-hero-title": { "line-height": "1.45" } },
  { ".mk-page-hero-stage": {
    "display": "grid",
    "justify-items": "center",
    "margin-block": "clamp(2.5rem, 5vw, 4rem) calc(-1 * clamp(3rem, 7vw, 5rem))",
    "max-block-size": "30rem",
    "overflow": "hidden",
    "perspective": "2000px",
    "mask-image": "linear-gradient(to bottom, #000 50%, transparent 100%)",
  } },
  { ".mk-page-hero-shot": {
    "inline-size": "min(60rem, 92vw)",
    "transform-origin": "50% 100%",
  } },
  /*
   * The hero shots stand upright, leaning back from the top, and come flat
   * as the reader scrolls (9 Dec 2026). The timeline is the root scroller,
   * not view(): the page-hero stage clips with overflow: hidden, which would
   * make view() resolve against it and never run. Without scroll timelines,
   * or with reduced motion, the shot is simply flat. Print cancels it.
   */
  { "@keyframes mk-hero-flatten": {
    "from": { "transform": "rotateX(24deg) scale(0.94)" },
    "to": { "transform": "rotateX(0deg) scale(1)" },
  } },
  { "@supports (animation-timeline: scroll())": {
    "@media (prefers-reduced-motion: no-preference)": {
      ".mk-hs-app, .mk-page-hero-shot": {
        "animation": "mk-hero-flatten linear both",
        "animation-timeline": "scroll(root block)",
        "animation-range": "0 60vh",
      },
    },
  } },
  { "@media print": {
    ".mk-hs-app, .mk-page-hero-shot": { "animation": "none", "transform": "none" },
  } },
  /* ── Inner-page cards, terms and steps: the homepage's card, with no icon
     tile, no arrow and no dot bullets (9 Dec 2026). A card that leads
     somewhere is itself the link. ───────────────────────────────────── */
  { ".mk-page-card": {
    "display": "flex",
    "flex-direction": "column",
    "inline-size": "100%",
    "block-size": "100%",
    "padding": "1.5rem",
  } },
  { ".mk-page-card-link": { "color": "inherit", "text-decoration": "none" } },
  { ".mk-page-card-link:hover": { "background": "oklch(0.2 0.004 286 / 0.7)" } },
  { ".mk-page-bullets": {
    "margin-block": "1rem 0",
    "padding": "0",
    "list-style": "none",
    "font-size": "var(--fs-ui)",
    "line-height": "1.6",
    "color": "var(--text-muted)",
  } },
  { ".mk-page-bullets li": { "padding-block": "0.5rem" } },
  { ".mk-page-bullets li + li": { "border-block-start": "1px solid var(--hairline)" } },
  { ".mk-page-card-note": {
    "margin-block": "1rem 0",
    "padding-block-start": "0.875rem",
    "border-block-start": "1px solid var(--hairline)",
    "font-size": "var(--fs-ui)",
    "line-height": "1.6",
    "color": "var(--text-muted)",
  } },
  { ".mk-page-card-more": {
    "margin": "auto 0 0",
    "padding-block-start": "1.25rem",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "color": "var(--text-muted)",
    "text-decoration-line": "underline",
    "text-decoration-color": "oklch(1 0 0 / 0.2)",
    "text-underline-offset": "0.3em",
    "transition": "color var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-page-card-link:hover .mk-page-card-more": { "color": "var(--text)" } },
  { ".mk-page-steps": {
    "display": "grid",
    "grid-template-columns": "repeat(auto-fit, minmax(14rem, 1fr))",
    "gap": "1.75rem 2rem",
    "margin": "0",
    "padding": "0",
    "list-style": "none",
  } },
  { ".mk-page-step": {
    "padding-block-start": "1.25rem",
    "border-block-start": "1px solid var(--hairline-strong)",
  } },
  { ".mk-page-step-num": {
    "display": "block",
    "margin-block-end": "0.75rem",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "font-variant-numeric": "tabular-nums",
    "color": "var(--text-muted)",
  } },
  { "@media (prefers-reduced-motion: reduce)": {
    ".mk-hs-journey-end": { "animation": "none" },
    ".mk-hs-lang, .mk-hs-who-nabeeh, .mk-hs-guide-sheet": { "transition": "none" },
  } },
];

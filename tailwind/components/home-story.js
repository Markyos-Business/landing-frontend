/*
 * The homepage, copy v6, in the reference design's language (direction A).
 *
 * Start-aligned headlines, plain muted eyebrows, product pictures that
 * stand upright and come flat on scroll, lightly raised cards, rows of
 * four features with no boxes at all, and one joined pricing panel. Every
 * rule is logical, so the Arabic page is the mirror of the English one
 * without a second rule.
 */

export const homeStoryStyles = [
  /* ── Shared ─────────────────────────────────────────────────────────── */
  { ".mk-hs-section": {
    "position": "relative",
    "padding-block": "clamp(4rem, 8vw, 7rem)",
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
    "overflow": "clip",
    "border-radius": "16px",
    "background": "var(--surface-2)",
    "box-shadow": "var(--lift-card)",
    "transition": "box-shadow 250ms var(--mk-ease), background-color 250ms var(--mk-ease)",
  } },
  { ".mk-hs-card .mk-outline, .mk-hs-plan .mk-outline": {
    "background": "var(--canvas)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong), var(--shadow-small)",
  } },
  { ".mk-hs-card:hover": {
    "box-shadow": "inset 0 0 0 1px var(--mk-blue-edge), var(--shadow-panel)",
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
    "container-type": "inline-size",
    "grid-template-columns": "repeat(4, minmax(0, 1fr))",
    "gap": "1.75rem 2rem",
    "margin-block-start": "clamp(2.5rem, 5vw, 3.75rem)",
    "padding": "0",
    "list-style": "none",
  } },
  { "@media (width < 64rem)": {
    ".mk-hs-features": { "grid-template-columns": "repeat(2, minmax(0, 1fr))" },
  } },
  { "@media (width < 32rem)": {
    ".mk-hs-features": { "grid-template-columns": "minmax(0, 1fr)" },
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
    "padding-block": "clamp(3rem, 6vw, 5rem) 0",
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
    "background": "radial-gradient(closest-side, var(--mk-blue-soft), transparent)",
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
    "text-wrap": "balance",
    "font-size": "clamp(2rem, 5.3vw, 4.1rem)",
    "line-height": "1.22",
  } },
  { "[dir=\"rtl\"] .mk-hs-hero-title": { "line-height": "1.3" } },
  { ".mk-hs-hero-line": {
    "text-wrap": "balance",
    "margin-block": "1rem 0",
    "max-inline-size": "58ch",
    "font-size": "var(--fs-lead)",
    "line-height": "1.8",
    /* secondary, not muted: the line sits on the shader's blue light */
    "color": "var(--text-secondary)",
  } },
  /* Under the hero's buttons: the trial terms and a link down to the Nabeeh
     demo. Both quieter than the buttons and the line above them, so the
     hero still reads as one line and two ways in (19 Dec 2026). */
  { ".mk-hs-hero-after": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "column-gap": "1.25rem",
    "row-gap": "0.5rem",
    "margin-block-start": "1.25rem",
    "font-size": "var(--fs-ui)",
    "line-height": "1.6",
  } },
  { ".mk-hs-hero-note": {
    "margin": "0",
    "color": "var(--text-muted)",
  } },
  { ".mk-hs-hero-demo": {
    "display": "inline-flex",
    "align-items": "center",
    "gap": "0.375rem",
    /* A 44px target on touch without making the line taller on desktop. */
    "min-block-size": "2rem",
    "color": "var(--mk-blue-ink)",
    "transition": "color var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-hs-hero-demo:hover": { "color": "var(--mk-blue-deep)" } },
  { "@media (pointer: coarse)": { ".mk-hs-hero-demo": { "min-block-size": "2.75rem" } } },
  { ".mk-hs-hero-stage": {
    "position": "relative",
    "margin-block-start": "clamp(3rem, 6vw, 4.5rem)",
    "block-size": "clamp(22rem, 38vw, 30rem)",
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
    "min-block-size": "29rem",
    "border-radius": "18px",
    "background": "var(--canvas)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong), 0 6px 16px -6px rgb(16 32 68 / .12), 0 44px 96px -32px rgb(23 53 125 / .28)",
    "font-size": "0.8125rem",
    "color": "var(--text-secondary)",
    "transform-origin": "50% 100%",
  } },
  { ".mk-hs-app.mk-hs-app-shot": {
    "display": "block",
    "min-block-size": "0",
    "overflow": "hidden",
    "border": "1px solid var(--hairline-strong)",
  } },
  { ".mk-hs-inset-shot": {
    "padding": "0",
    "overflow": "hidden",
  } },
  { "@media (48rem <= width < 64rem)": {
    ".mk-hs-app": { "grid-template-columns": "16rem minmax(0, 1fr)" },
    ".mk-hs-app-side": { "display": "none" },
  } },
  { "@media (width < 48rem)": {
    ".mk-hs-app": { "grid-template-columns": "minmax(0, 1fr)", "inline-size": "92vw", "align-content": "start" },
    ".mk-hs-app-side, .mk-hs-app-stages li:not([data-state=now])": { "display": "none" },
    ".mk-hs-app .mk-hs-app-stages": { "padding": "1rem 1rem 0", "border": "none" },
    ".mk-hs-app .mk-hs-app-panel": { "padding": "1rem 1.25rem" },
    ".mk-hs-hero .mk-hs-hero-stage": { "block-size": "26rem", "mask-image": "linear-gradient(#000 80%, transparent)" },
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
    "display": "flex",
    "align-items": "center",
    "gap": "0.6rem",
    "padding": "0.5rem 0.75rem",
    "border-radius": "8px",
  } },
  { ".mk-hs-app-nav li[data-active=\"true\"]": {
    "background": "var(--mk-blue-soft)",
    "color": "var(--mk-blue-ink)",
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
    "background": "var(--mk-blue-soft)",
    "box-shadow": "inset 0 0 0 1px var(--mk-blue-edge)",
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
    "display": "grid",
    "grid-template-columns": "auto minmax(0, 1fr)",
    "gap": "0.875rem",
    "align-items": "center",
    "padding": "1.125rem",
    "border-radius": "12px",
    "background": "linear-gradient(125deg, var(--surface-2), var(--mk-blue-soft))",
    "box-shadow": "inset 0 0 0 1px color-mix(in srgb, var(--mk-blue) 20%, transparent)",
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
    "background": "var(--secondary)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "color": "var(--text)",
  } },

  /* The Nabeeh section's "you decide" note: the former third problem card,
     one line beside the demo rather than a card of its own (19 Dec 2026). */
  { ".mk-hs-control": {
    "display": "flex",
    "align-items": "flex-start",
    "gap": "0.625rem",
    "margin-block": "1.25rem 0",
    "padding": "0.875rem 1rem",
    "max-inline-size": "34rem",
    "border-radius": "10px",
    "background": "var(--secondary)",
    "box-shadow": "inset 0 0 0 1px var(--hairline)",
    "font-size": "var(--fs-ui)",
    "line-height": "1.7",
    "color": "var(--text-secondary)",
  } },
  { ".mk-hs-control > .las": {
    "margin-block-start": "0.25rem",
    "color": "var(--mk-state-approved)",
  } },
  { ".mk-hs-control strong": { "color": "var(--text)", "font-weight": "600" } },

  /* ── 2. Who it's for ────────────────────────────────────────────────── */
  { ".mk-hs-who-grid": {
    "display": "grid",
    "gap": "1rem",
    "margin": "clamp(2.5rem, 5vw, 3.5rem) 0 0",
    "padding": "0",
    "list-style": "none",
  } },
  { "@media (width >= 48rem)": {
    ".mk-hs-who-grid": { "grid-template-columns": "repeat(2, minmax(0, 1fr))" },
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
    "background": "var(--canvas)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong), var(--shadow-small)",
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
    "background": "var(--hairline-strong)",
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
  { ".mk-hs-journey-track": { "border-block-start": "1px dashed var(--mk-demo-line)" } },
  { ".mk-hs-journey-fill": {
    "block-size": "2px",
    "margin-block-start": "-0.5px",
    "background": "var(--mk-blue)",
    "box-shadow": "none",
    "transform-origin": "0% 50%",
  } },
  { "[dir=\"rtl\"] .mk-hs-journey-fill": { "transform-origin": "100% 50%" } },
  { ".mk-hs-journey-node": {
    "position": "absolute",
    "inset-block-start": "50%",
    "inline-size": "10px",
    "block-size": "10px",
    "margin-block-start": "-5px",
    "margin-inline-start": "-5px",
    "border-radius": "999px",
    "border": "1px solid var(--mk-demo-line)",
    "background": "var(--canvas)",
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
    "background": "var(--canvas)",
    "color": "var(--text-secondary)",
  } },
  { ".mk-hs-journey-end[data-at=\"start\"]": { "inset-inline-start": "0" } },
  { ".mk-hs-journey-end[data-at=\"end\"]": {
    "inset-inline-end": "0",
    "background": "var(--mk-blue)",
    "box-shadow": "none",
    "color": "oklch(1 0 0)",
    "animation": "mk-hs-pulse 2.6s ease-in-out infinite",
  } },
  { "@keyframes mk-hs-pulse": {
    "0%, 100%": { "box-shadow": "0 0 0 4px var(--mk-blue-soft)" },
    "50%": { "box-shadow": "0 0 0 8px var(--surface-2)" },
  } },
  { ".mk-hs-who-nabeeh": {
    "transition": "translate 400ms var(--mk-ease), rotate 400ms var(--mk-ease)",
    "rotate": "-6deg",
  } },
  { ".mk-hs-who-card:hover .mk-hs-who-nabeeh": { "translate": "0 -6px", "rotate": "0deg" } },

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
    "background": "var(--secondary)",
  } },
  { ".mk-hs-cell span": { "font-size": "0.75rem", "color": "var(--text-faint)" } },
  { ".mk-hs-cell b": { "font-size": "var(--fs-ui)", "font-weight": "500", "color": "var(--text)" } },

  /* ── 6. Pricing ─────────────────────────────────────────────────────── */
  { ".mk-hs-plans": {
    "display": "grid",
    "margin-block-start": "clamp(2rem, 4vw, 3rem)",
    "border-radius": "18px",
    "overflow": "clip",
    "box-shadow": "var(--lift-blue)",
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
    "background": "var(--canvas)",
  } },
  { ".mk-hs-plan[data-lit=\"true\"]": {
    "background": "linear-gradient(180deg, var(--mk-blue-soft), var(--canvas))",
    "box-shadow": "inset 0 3px 0 var(--mk-blue)",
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
    "gap": "0.75rem",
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
    "padding-block": "clamp(4rem, 9vw, 8rem)",
    "border-block-start": "1px solid var(--hairline)",
  } },
  { ".mk-hs-final-glow": {
    "position": "absolute",
    "inset": "0",
    "background": "linear-gradient(90deg, rgb(246 249 255 / .98) 5%, rgb(233 241 255 / .91) 58%, rgb(192 214 255 / .65)), url(/brand/mk-cobalt.webp) 50% 48% / cover",
    "pointer-events": "none",
  } },
  { "[dir=\"rtl\"] .mk-hs-final-glow": { "transform": "scaleX(-1)" } },
  { ".mk-hs-final-title": {
    "margin": "0",
    "font-size": "var(--fs-h2)",
  } },


  /* ── Page heroes (content/pages): start-aligned, with the product tilted
     under them as on the homepage ────────────────────────────────────── */
  { ".mk-page-hero-title": {
    "font-size": "var(--fs-display)",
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
      ".mk-hs-hero-stage": { "view-timeline-name": "--workspace" },
      ".mk-hs-app": {
        "animation": "mk-hero-flatten linear both",
        "animation-timeline": "--workspace",
        "animation-range": "entry 30% entry calc(30% + 60vh)",
      },
      ".mk-page-hero-shot": {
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
  { ".mk-page-card-link:hover": { "background": "var(--surface-2)" } },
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
    "transition": "color var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-page-card-link:hover .mk-page-card-more": { "color": "var(--accent-on-soft)" } },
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
    ".mk-hs-lang, .mk-hs-who-nabeeh": { "transition": "none" },
  } },

  /* ── v7 Editorial Split Bands & Reserved Capture Frames (S01–S29, G1) ─ */
  { ".mk-v7-hero-grid": {
    "display": "grid",
    "gap": "clamp(2rem, 4vw, 3.5rem)",
    "align-items": "center",
  } },
  { "@media (width >= 60rem)": {
    ".mk-v7-hero-grid": {
      "grid-template-columns": "minmax(0, 1.12fr) minmax(0, 0.96fr)",
    },
  } },
  { ".mk-v7-split": {
    "display": "grid",
    "gap": "clamp(2rem, 4.5vw, 4rem)",
    "align-items": "center",
  } },
  { "@media (width >= 56rem)": {
    ".mk-v7-split": {
      "grid-template-columns": "minmax(0, 1.05fr) minmax(0, 0.95fr)",
    },
    ".mk-v7-split-flip .mk-v7-split-media": {
      "order": "-1",
    },
  } },
  { ".mk-v7-split-copy": {
    "display": "flex",
    "flex-direction": "column",
    "align-items": "flex-start",
  } },
  { ".mk-v7-statement": {
    "max-inline-size": "46rem",
    "margin-inline": "auto",
    "text-align": "center",
  } },
  { ".mk-v7-founder": {
    "max-inline-size": "46rem",
    "margin-inline": "auto",
    "padding": "clamp(1.75rem, 3.5vw, 2.75rem)",
    "border-radius": "22px",
    "background": "var(--surface-2)",
    "box-shadow": "var(--lift-card)",
  } },
  { ".mk-v7-faq-grid": {
    "display": "grid",
    "gap": "2rem 2.75rem",
    "margin-block-start": "2.25rem",
  } },
  { "@media (width >= 48rem)": {
    ".mk-v7-faq-grid": {
      "grid-template-columns": "repeat(2, minmax(0, 1fr))",
    },
  } },
  { ".mk-capture-frame": {
    "position": "relative",
    "inline-size": "100%",
    "overflow": "hidden",
    "border-radius": "18px",
    "background": "radial-gradient(ellipse at 40% 20%, var(--surface-1), var(--canvas) 80%)",
    "border": "1px solid var(--hairline)",
  } },
  { ".mk-capture-frame[data-preview=scene] .mk-capture-open": {
    "container-type":"inline-size",
    "block-size":"clamp(20rem, 27vw, 26rem)",
  } },
  { ".mk-capture-bar": {
    "display": "flex",
    "align-items": "center",
    "justify-content": "space-between",
    "padding-block": "0.625rem",
    "padding-inline": "0.95rem",
    "border-block-end": "1px solid var(--hairline)",
    "background": "color-mix(in oklab, var(--surface-2) 60%, transparent)",
  } },
  { ".mk-capture-dots": {
    "display": "inline-flex",
    "gap": "0.35rem",
  } },
  { ".mk-capture-dots i": {
    "display": "block",
    "inline-size": "0.45rem",
    "block-size": "0.45rem",
    "border-radius": "999px",
    "background": "var(--hairline-strong)",
  } },
  { ".mk-capture-id": {
    "padding-block": "0.125rem",
    "padding-inline": "0.5rem",
    "border-radius": "999px",
    "background": "var(--accent-soft)",
    "color": "var(--mk-blue-ink)",
    "font-size": "0.75rem",
    "font-weight": "500",
    "font-variant-numeric": "tabular-nums",
  } },
  { ".mk-capture-stage": {
    "position": "relative",
    "display": "grid",
    "place-items": "center",
    "aspect-ratio": "16 / 10",
    "padding": "1.5rem",
    "overflow": "hidden",
  } },
  { ".mk-capture-hero .mk-capture-stage": {
    "aspect-ratio": "16 / 11",
  } },
  { ".mk-capture-glow": {
    "position": "absolute",
    "inset": "15% 18%",
    "border-radius": "999px",
    "background": "none",
    "pointer-events": "none",
  } },
  { ".mk-capture-grid": {
    "position": "absolute",
    "inset": "0",
    "background-image": "linear-gradient(to right, var(--hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--hairline) 1px, transparent 1px)",
    "background-size": "32px 32px",
    "mask-image": "radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%)",
    "pointer-events": "none",
  } },
  { ".mk-capture-badge": {
    "position": "relative",
    "z-index": "1",
    "display": "flex",
    "flex-direction": "column",
    "align-items": "center",
    "gap": "0.45rem",
    "padding": "1rem 1.375rem",
    "border-radius": "14px",
    "background": "color-mix(in oklab, var(--canvas) 76%, transparent)",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 34%, var(--hairline-strong))",
    "text-align": "center",
  } },
  { ".mk-capture-code": {
    "font-size": "1.125rem",
    "font-weight": "600",
    "letter-spacing": "0.06em",
    "color": "var(--mk-blue-ink)",
    "font-variant-numeric": "tabular-nums",
  } },
  { ".mk-capture-caption": {
    "font-size": "var(--fs-eyebrow)",
    "color": "var(--text-muted)",
    "max-inline-size": "24ch",
  } },
  { ".mk-capture-img": {
    "display": "block",
    "inline-size": "100%",
    "block-size": "auto",
  } },
  { "figure.mk-capture-frame": {
    "margin": "0",
  } },
  { ".mk-capture-open": {
    "position": "relative",
    "display": "block",
    "overflow": "clip",
    "border-radius": "inherit",
    "user-select": "none",
  } },
  /* ── Redesigned Home v7: centered hero, interactive stage, paths & bento ── */
  { ".mk-v7-hero-center": {
    "display": "flex",
    "flex-direction": "column",
    "align-items": "center",
    "text-align": "center",
    "max-inline-size": "52rem",
    "margin-inline": "auto",
  } },
  { ".mk-v7-hero-sub": {
    "margin-block": "1.25rem 0",
    "max-inline-size": "54ch",
    "font-size": "var(--fs-lead)",
    "line-height": "1.75",
    "color": "var(--text-muted)",
  } },
  { ".mk-v7-hero-stage": {
    "margin-block-start": "clamp(2.5rem, 5vw, 4rem)",
    "max-inline-size": "60rem",
    "margin-inline": "auto",
  } },
  { ".mk-v7-stage-head": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "justify-content": "space-between",
    "gap": "1.25rem",
    "margin-block-end": "2rem",
  } },
  { ".mk-v7-tabs": {
    "display": "inline-flex",
    "flex-wrap": "wrap",
    "gap": "0.375rem",
    "padding": "0.35rem",
    "border-radius": "999px",
    "background": "var(--surface-1)",
    "border": "1px solid var(--hairline-strong)",
  } },
  { ".mk-v7-tab": {
    "display": "inline-flex",
    "align-items": "center",
    "gap": "0.5rem",
    "padding": "0.55rem 1rem",
    "border-radius": "999px",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "color": "var(--text-muted)",
    "transition": "background-color 180ms var(--mk-ease), color 180ms var(--mk-ease)",
    "cursor": "pointer",
  } },
  { ".mk-v7-tab:hover": {
    "color": "var(--text)",
  } },
  { ".mk-v7-tab[data-active=\"true\"]": {
    "background": "var(--accent)",
    "color": "var(--mk-on-deep)",
  } },
  { ".mk-v7-stage-body": {
    "display": "grid",
    "grid-template-columns": "minmax(0, 1fr) minmax(0, 1.3fr)",
    "gap": "clamp(1.75rem, 4vw, 3.5rem)",
    "align-items": "center",
    "padding": "clamp(1.5rem, 3vw, 2.5rem)",
    "border-radius": "var(--radius-card)",
    "background": "var(--surface-1)",
    "border": "1px solid var(--hairline-strong)",
  } },
  { "@media (width < 56rem)": {
    ".mk-v7-stage-body": {
      "grid-template-columns": "1fr",
    },
  } },
  { ".mk-v7-paths": {
    "display": "grid",
    "grid-template-columns": "repeat(2, minmax(0, 1fr))",
    "gap": "1.25rem",
  } },
  { "@media (width < 48rem)": {
    ".mk-v7-paths": {
      "grid-template-columns": "1fr",
    },
  } },
  { ".mk-v7-path-card": {
    "display": "flex",
    "flex-direction": "column",
    "padding": "clamp(1.75rem, 3vw, 2.5rem)",
    "border-radius": "var(--radius-card)",
    "background": "var(--surface-1)",
    "border": "1px solid var(--hairline-strong)",
  } },
  { ".mk-v7-card-icon": {
    "display": "grid",
    "place-items": "center",
    "inline-size": "2.5rem",
    "block-size": "2.5rem",
    "margin-block-end": "1.25rem",
    "border-radius": "var(--mk-r-button)",
    "background": "var(--accent-soft)",
    "color": "var(--accent-on-soft)",
  } },
  { ".mk-v7-bento": {
    "display": "grid",
    "grid-template-columns": "repeat(2, minmax(0, 1fr))",
    "gap": "1.25rem",
  } },
  { "@media (width < 52rem)": {
    ".mk-v7-bento": {
      "grid-template-columns": "1fr",
    },
  } },
  { ".mk-v7-bento-card": {
    "display": "flex",
    "flex-direction": "column",
    "padding": "clamp(1.5rem, 2.5vw, 2rem)",
    "border-radius": "var(--radius-card)",
    "background": "var(--surface-1)",
    "border": "1px solid var(--hairline-strong)",
  } },
  { ".mk-v7-bento-top": {
    "display": "flex",
    "align-items": "center",
    "gap": "0.875rem",
  } },
  { ".mk-v7-bento-top .mk-v7-card-icon": {
    "margin-block-end": "0",
    "flex": "none",
  } },
  { ".mk-v7-example-pair": {
    "display": "grid",
    "grid-template-columns": "repeat(2, minmax(0, 1fr))",
    "gap": "0.75rem",
    "margin-block-start": "1.25rem",
  } },
  { "@media (width < 36rem)": {
    ".mk-v7-example-pair": {
      "grid-template-columns": "1fr",
    },
  } },
  { ".mk-v7-ex-before, .mk-v7-ex-after, .mk-v7-ex-lang": {
    "display": "flex",
    "flex-direction": "column",
    "gap": "0.35rem",
    "padding": "0.875rem 1rem",
    "border-radius": "var(--radius-widget)",
    "border": "1px solid var(--hairline)",
    "background": "var(--surface-2)",
    "font-size": "var(--fs-ui)",
    "line-height": "1.55",
    "color": "var(--text)",
  } },
  { ".mk-v7-ex-before": {
    "color": "var(--text-muted)",
  } },
  { ".mk-v7-ex-after": {
    "border-color": "color-mix(in oklab, var(--accent) 42%, transparent)",
    "background": "color-mix(in oklab, var(--accent-soft) 55%, var(--surface-2))",
  } },
  { ".mk-v7-ex-label": {
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "600",
    "color": "var(--accent-on-soft)",
  } },
  { ".mk-v7-ex-before .mk-v7-ex-label": {
    "color": "var(--text-muted)",
  } },
  { ".mk-v7-text-link": {
    "display": "inline-flex",
    "align-items": "center",
    "gap": "0.45rem",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "color": "var(--mk-blue-ink)",
    "transition": "opacity 160ms var(--mk-ease)",
  } },
  { ".mk-v7-text-link:hover": {
    "opacity": "0.82",
  } },
  { ".mk-v7-faq-wrap": {
    "max-inline-size": "48rem",
    "margin-inline": "auto",
  } },
];

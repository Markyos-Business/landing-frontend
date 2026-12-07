/*
 * The v5 homepage (src/components/public/home-v5), site copy v5.3 §2 and §3.
 *
 * Tokens only. Placement is logical everywhere, which is what mirrors the
 * hero's cards: card 1 is anchored at the window's centre with a negative
 * `margin-inline-start`, so it sits on the left in English and on the right
 * in Arabic with no branch in the component. Cards are placed with margins,
 * never `transform`: Framer Motion owns `transform` on those elements for
 * the entrance and the drop-in.
 */
export const homeV5Styles = [
  /* ── Hero (§3.1) ───────────────────────────────────────────────────── */
  { ".mk-v5-hero": {
    "position": "relative",
    "padding-block": "clamp(3rem, 8vw, 6rem) 0",
    "overflow": "hidden",
  } },
  { ".mk-v5-eyebrow": {
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "color": "var(--text-muted)",
  } },
  { ".mk-v5-h1": {
    "margin-block-start": "1rem",
    "font-family": "var(--font-display)",
    "font-size": "clamp(2.5rem, 5.2vw, 3.875rem)",
    "font-weight": "500",
    "letter-spacing": "-0.025em",
    "line-height": "1.16",
    "color": "var(--text)",
  } },
  /* Arabic: the Arabic face, one step larger, never tracked, more leading. */
  { "[dir=\"rtl\"] .mk-v5-h1": {
    "font-family": "var(--font-arabic)",
    "font-size": "clamp(2.75rem, 5.6vw, 4.125rem)",
    "letter-spacing": "0",
    "line-height": "1.3",
  } },
  { ".mk-v5-sub": {
    "max-inline-size": "46rem",
    "margin-inline": "auto",
    "margin-block-start": "1.25rem",
    "font-size": "var(--fs-lead)",
    "line-height": "1.55",
    "color": "var(--text-muted)",
  } },
  { ".mk-v5-buttons": {
    "display": "flex",
    "flex-wrap": "wrap",
    "justify-content": "center",
    "gap": "0.75rem",
    "margin-block-start": "2rem",
  } },
  /* Two buttons of equal size (§3.1). */
  { ".mk-v5-buttons > .mk-btn": {
    "min-inline-size": "15rem",
  } },
  { ".mk-v5-under": {
    "margin-block-start": "1rem",
    "font-size": "var(--fs-ui)",
    "color": "var(--text-muted)",
  } },
  { ".mk-v5-link": {
    "font-weight": "500",
    "color": "var(--mk-blue-ink)",
    "text-decoration": "underline",
    "text-underline-offset": "0.2em",
  } },

  /* The stage: one container, about 1080px wide, holding window and cards. */
  { ".mk-v5-stage": {
    "position": "relative",
    "max-inline-size": "67.5rem",
    "margin-inline": "auto",
    "margin-block-start": "3.5rem",
    "padding-inline": "var(--mk-gutter, 20px)",
  } },
  { ".mk-v5-window": {
    "position": "relative",
    "overflow": "hidden",
    "border-radius": "27px",
    "background": "color-mix(in oklab, var(--surface-1) 82%, transparent)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
  } },
  /* The hero's window peeks up from the bottom and fades into the page. */
  { ".mk-v5-hero .mk-v5-window": {
    "max-block-size": "26rem",
    "border-end-start-radius": "0",
    "border-end-end-radius": "0",
    "mask-image": "linear-gradient(to bottom, #000 62%, transparent 100%)",
  } },
  { ".mk-v5-cards": {
    "position": "absolute",
    "inset": "0",
    "z-index": "2",
    "pointer-events": "none",
  } },
  { ".mk-v5-card": {
    "position": "absolute",
    "inset-block-start": "50%",
    "inset-inline-start": "50%",
    "display": "grid",
    "gap": "0.5rem",
    "max-inline-size": "15rem",
    "padding": "0.875rem",
    "border-radius": "var(--radius-card)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong), 0 24px 48px -12px rgba(0, 0, 0, 0.7)",
    "font-size": "var(--fs-ui)",
    "pointer-events": "auto",
  } },
  /* Offsets from the window's centre. Up to 1200px the cards rest on the
     window's top edge; wider, there is room beside the headline, so card 1
     sits beside line 1 and card 2 beside line 2 (§2.2), clear of the sub. */
  { ".mk-v5-card-one": {
    "margin-inline-start": "-24rem",
    "margin-block-start": "-15rem",
  } },
  { ".mk-v5-card-two": {
    "margin-inline-start": "10rem",
    "margin-block-start": "-11rem",
  } },
  { "@media (width >= 1200px)": {
    ".mk-v5-card-one": { "margin-inline-start": "-33rem", "margin-block-start": "-39.5rem" },
    ".mk-v5-card-two": { "margin-inline-start": "23rem", "margin-block-start": "-36rem" },
  } },
  { ".mk-v5-file": {
    "display": "inline-flex",
    "align-items": "center",
    "gap": "0.5rem",
    "font-weight": "500",
    "font-variant-numeric": "tabular-nums",
  } },
  { ".mk-v5-post": {
    "line-height": "1.5",
  } },
  { ".mk-v5-score": {
    "display": "inline-flex",
    "align-items": "center",
    "gap": "0.5rem",
    "justify-self": "start",
    "padding-block": "0.25rem",
    "padding-inline": "0.5rem",
    "border-radius": "var(--mk-r-status, 6px)",
    "background": "var(--mk-state-approved-soft, rgba(0, 222, 104, 0.14))",
    "font-size": "var(--fs-eyebrow)",
  } },
  { ".mk-v5-score b": {
    "font-weight": "600",
  } },
  /* A label for who did what. Never a cursor (§3.3). Warm, so it reads as
     a person rather than as UI. */
  { ".mk-v5-tag": {
    "justify-self": "start",
    "padding-block": "0.1875rem",
    "padding-inline": "0.5rem",
    "border-radius": "var(--radius-pill)",
    "background": "var(--mk-state-expiring-soft, rgba(255, 187, 0, 0.14))",
    "color": "var(--text)",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
  } },
  /* Below 810px the cards leave the stage and sit above the window. */
  { "@media (width < 810px)": {
    ".mk-v5-cards": {
      "position": "static",
      "display": "flex",
      "flex-wrap": "wrap",
      "justify-content": "center",
      "gap": "0.75rem",
      "margin-block-end": "1.25rem",
    },
    ".mk-v5-card": {
      "position": "static",
      "margin": "0",
    },
    ".mk-v5-buttons > .mk-btn": {
      "min-inline-size": "0",
      "flex": "1 1 12rem",
    },
  } },

  /* ── 2.4 One home: the pinned story and its tabbed fallback ─────────── */
  { ".mk-v5-pin": {
    "position": "relative",
  } },
  { ".mk-v5-pin-inner": {
    "position": "sticky",
    "inset-block-start": "calc(var(--mk-header-h) + 2rem)",
    "display": "grid",
    "grid-template-columns": "minmax(0, 1fr) minmax(0, 1.7fr)",
    "align-items": "center",
    "gap": "3rem",
    "min-block-size": "calc(100vh - var(--mk-header-h) - 4rem)",
  } },
  { ".mk-v5-stage-list": {
    "display": "grid",
    "gap": "1.75rem",
  } },
  { ".mk-v5-stage-text": {
    "display": "grid",
    "gap": "0.25rem",
    "padding-inline-start": "1rem",
    "border-inline-start": "2px solid var(--hairline-strong)",
    "transition": "border-color var(--mk-dur-base) var(--mk-ease)",
  } },
  /* Inactive stages recede by colour, not opacity (A11Y-5, 5 Dec review).
     At opacity 0.45 the white title measured 4.49:1 and the muted line under
     it 2.1:1; no opacity that still reads as "dimmed" gets the muted line
     past 4.5:1. The muted ink alone is 6.2:1 on the canvas, and the active
     stage keeps white text and the blue edge. */
  { ".mk-v5-stage-text > *": {
    "transition": "color var(--mk-dur-base) var(--mk-ease)",
  } },
  { ".mk-v5-stage-text:not([data-active=\"true\"]) > *": {
    "color": "var(--text-muted)",
  } },
  { ".mk-v5-stage-text[data-active=\"true\"]": {
    "border-inline-start-color": "var(--accent)",
  } },
  { ".mk-v5-window-story": {
    "min-block-size": "22rem",
    "max-block-size": "26rem",
  } },
  /* Not positioned: a card that drops in anchors to the window, which
     clips, rather than to the screen, which is taller than the window. */
  { ".mk-v5-screen": {
    "padding": "1rem",
  } },
  { ".mk-v5-drop": {
    "position": "absolute",
    "inset-block-end": "1rem",
    "inset-inline-end": "1rem",
    "inset-block-start": "auto",
    "inset-inline-start": "auto",
  } },
  { ".mk-v5-tabs": {
    "display": "flex",
    "gap": "0.5rem",
    "margin-block-end": "1.25rem",
  } },
  { ".mk-v5-tab": {
    "min-block-size": "2.75rem",
    "padding-inline": "1.125rem",
    "border-radius": "var(--radius-pill)",
    "background": "var(--surface-2)",
    "font-weight": "500",
    "color": "var(--text-muted)",
    "cursor": "pointer",
  } },
  { ".mk-v5-tab[aria-selected=\"true\"]": {
    "background": "var(--surface-3)",
    "color": "var(--text)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
  } },
  { ".mk-v5-panel": {
    "display": "grid",
    "gap": "1.25rem",
  } },
  /* Wide but tabbed (reduced motion): only the chosen chapter shows. */
  { "@media (width >= 810px)": {
    ".mk-v5-panel[data-active=\"false\"]": { "display": "none" },
    ".mk-v5-panel": { "grid-template-columns": "minmax(0, 1fr) minmax(0, 1.7fr)", "align-items": "center", "gap": "3rem" },
  } },
  /* A phone: the chapters are a swipeable row the tabs follow. */
  { "@media (width < 810px)": {
    ".mk-v5-swipe": {
      "display": "flex",
      "gap": "1rem",
      "overflow-x": "auto",
      "scroll-snap-type": "x mandatory",
      "scrollbar-width": "none",
      "overscroll-behavior-x": "contain",
    },
    ".mk-v5-panel": {
      "flex": "0 0 100%",
      "scroll-snap-align": "start",
    },
    ".mk-v5-window-story": { "min-block-size": "18rem", "max-block-size": "20rem" },
  } },
  { ".mk-v5-middle": {
    "max-inline-size": "48rem",
    "font-size": "var(--fs-lead)",
    "line-height": "1.55",
  } },

  /* ── 2.5 Nabeeh: one mark, a line to every part ───────────────── */
  { ".mk-v5-brain": {
    "display": "grid",
    "grid-template-columns": "12rem minmax(0, 1fr)",
    "align-items": "center",
    "gap": "0",
  } },
  { ".mk-v5-brain-core": {
    "display": "grid",
    "justify-items": "center",
    "gap": "0.75rem",
    "padding": "1.5rem",
    "border-radius": "var(--radius-card)",
    "background": "var(--accent-soft)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "font-weight": "500",
  } },
  { ".mk-v5-brain-rows": {
    "inline-size": "100%",
    "border-collapse": "collapse",
  } },
  { ".mk-v5-brain-row th, .mk-v5-brain-row td": {
    "padding-block": "0.875rem",
    "border-block-end": "1px solid var(--hairline)",
    "text-align": "start",
    "vertical-align": "middle",
    "font-size": "var(--fs-ui)",
  } },
  { ".mk-v5-brain-row th": {
    "inline-size": "38%",
    "font-weight": "500",
    "white-space": "nowrap",
  } },
  { ".mk-v5-brain-row td": {
    "color": "var(--text-muted)",
  } },
  /* The line from the mark to the row. It grows from the mark's side:
     transform-origin is numeric so it can flip with the direction. */
  { ".mk-v5-brain-line": {
    "display": "inline-block",
    "inline-size": "2.5rem",
    "block-size": "2px",
    "margin-inline-end": "0.75rem",
    "vertical-align": "middle",
    "border-radius": "2px",
    "background": "var(--accent)",
    "box-shadow": "0 0 12px var(--accent)",
    "transform-origin": "0 50%",
  } },
  { "[dir=\"rtl\"] .mk-v5-brain-line": {
    "transform-origin": "100% 50%",
  } },
  { "@media (width < 810px)": {
    ".mk-v5-brain": { "grid-template-columns": "minmax(0, 1fr)", "gap": "1rem" },
    ".mk-v5-brain-core": { "justify-self": "start", "grid-auto-flow": "column", "padding": "0.75rem 1rem" },
    ".mk-v5-brain-row th": { "white-space": "normal", "inline-size": "auto" },
    ".mk-v5-brain-line": { "inline-size": "1rem" },
  } },

  /* ── 2.7 Comparison: the Markyos column reads first ────────────────── */
  { ".mk-v5-compare td:nth-child(3)": {
    "color": "var(--text)",
  } },
  { ".mk-v5-compare": {
    "min-inline-size": "48rem",
  } },

  /* ── v5 pages (src/components/public/v5) ───────────────────────────── */
  /* A whole card is the link: it lifts its edge on hover, no arrow (the
     site has none since 6 Nov 2026; the words say where it goes). */
  { ".mk-v5-linkcard": {
    "transition": "box-shadow var(--mk-dur-fast) var(--mk-ease), background-color var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-v5-linkcard:hover": {
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent) 45%, transparent)",
  } },
  /* "Nabeeh with you" / "Nabeeh here": the engine on this page. */
  { ".mk-v5-brainblock": {
    "display": "flex",
    "align-items": "flex-start",
    "gap": "1.25rem",
    "padding": "1.5rem",
    "border-radius": "var(--radius-card)",
    "background": "var(--accent-soft)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
  } },

  /* Step numbers on the feature pages' "how it works". */
  { ".mk-v5-step": {
    "display": "inline-grid",
    "place-items": "center",
    "inline-size": "2rem",
    "block-size": "2rem",
    "border-radius": "var(--radius-pill)",
    "background": "var(--accent-soft)",
    "color": "var(--accent-on-soft)",
    "font-weight": "600",
  } },
  /* The small "Nabeeh" tag on the features it works in (/platform). */
  { ".mk-v5-braintag": {
    "display": "inline-flex",
    "padding-block": "0.125rem",
    "padding-inline": "0.5rem",
    "border-radius": "var(--radius-pill)",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent) 50%, transparent)",
    "color": "var(--accent-on-soft)",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
  } },
  { ".mk-v5-example": {
    "max-inline-size": "48rem",
    "padding": "1.25rem",
    "border-inline-start": "2px solid var(--accent)",
    "background": "var(--surface-1)",
    "border-start-end-radius": "var(--radius-card)",
    "border-end-end-radius": "var(--radius-card)",
  } },

  /* ── Nabeeh map (/platform/nabeeh #every-part) ───────── */
  { ".mk-v5-map": {
    "display": "grid",
    "grid-template-columns": "minmax(0, 1fr) auto minmax(0, 1fr)",
    "align-items": "center",
    "gap": "0",
  } },
  { ".mk-v5-map-side": {
    "display": "grid",
    "gap": "0.75rem",
    "margin": "0",
    "padding": "0",
    "list-style": "none",
  } },
  { ".mk-v5-map-core": {
    "display": "grid",
    "justify-items": "center",
    "gap": "0.5rem",
    "padding": "2rem",
    "border-radius": "var(--radius-pill)",
    "background": "var(--accent-soft)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong), 0 0 60px -10px var(--accent)",
    "font-weight": "500",
  } },
  { ".mk-v5-node": {
    "position": "relative",
    "display": "flex",
    "align-items": "center",
    "gap": "0.5rem",
    "inline-size": "100%",
    "min-block-size": "2.75rem",
    "padding-inline": "1rem",
    "border-radius": "var(--radius-widget)",
    "background": "var(--surface-1)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "text-align": "start",
    "cursor": "pointer",
    "transition": "box-shadow var(--mk-dur-fast) var(--mk-ease), background-color var(--mk-dur-fast) var(--mk-ease)",
  } },
  /* The line from each part to the mark: on the side facing the centre. */
  { ".mk-v5-node::after": {
    "content": "\"\"",
    "position": "absolute",
    "inset-block-start": "50%",
    "inline-size": "2.5rem",
    "block-size": "1px",
    "background": "var(--hairline-strong)",
    "transition": "background-color var(--mk-dur-fast) var(--mk-ease), box-shadow var(--mk-dur-fast) var(--mk-ease)",
  } },
  /* The connector's room is on the list, so each item starts flush. */
  { ".mk-v5-map-side[data-side=\"start\"]": { "padding-inline-end": "2.5rem" } },
  { ".mk-v5-map-side[data-side=\"end\"]": { "padding-inline-start": "2.5rem" } },
  { ".mk-v5-node[data-side=\"start\"]::after": { "inset-inline-start": "100%" } },
  { ".mk-v5-node[data-side=\"end\"]::after": { "inset-inline-end": "100%" } },
  { ".mk-v5-node[aria-pressed=\"true\"]": {
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--accent)",
  } },
  { ".mk-v5-node[aria-pressed=\"true\"]::after": {
    "background": "var(--accent)",
    "box-shadow": "0 0 10px var(--accent)",
  } },
  { ".mk-v5-map-row": {
    "max-inline-size": "40rem",
    "margin-inline": "auto",
    "margin-block-start": "2rem",
    "padding": "1.25rem",
    "border-radius": "var(--radius-card)",
    "background": "var(--surface-1)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "text-align": "center",
  } },
  { "@media (width < 810px)": {
    ".mk-v5-map": { "grid-template-columns": "minmax(0, 1fr)", "gap": "0.75rem" },
    ".mk-v5-map-core": { "order": "-1", "justify-self": "center", "padding": "1.25rem" },
    ".mk-v5-map-side[data-side]": { "padding-inline": "0" },
    ".mk-v5-node::after": { "display": "none" },
  } },

  /* ── The cookie banner (src/components/public/CookieBanner.tsx) ───── */
  { ".mk-cookie": {
    "position": "fixed",
    "inset-block-end": "1rem",
    "inset-inline": "1rem",
    "z-index": "60",
    "display": "grid",
    "gap": "0.75rem",
    "max-inline-size": "34rem",
    "padding": "1rem 1.25rem",
    "border-radius": "var(--radius-card)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong), 0 24px 48px -12px rgba(0, 0, 0, 0.7)",
    "font-size": "var(--fs-ui)",
  } },
  { ".mk-cookie-actions": {
    "display": "flex",
    "flex-wrap": "wrap",
    "gap": "0.5rem",
  } },
  { ".mk-cookie-panel": {
    "display": "grid",
    "gap": "0.5rem",
    "padding-block-start": "0.5rem",
    "border-block-start": "1px solid var(--hairline)",
  } },
  { ".mk-cookie-row": {
    "display": "flex",
    "align-items": "flex-start",
    "gap": "0.625rem",
  } },
  { ".mk-cookie-row input": {
    "margin-block-start": "0.25rem",
    "accent-color": "var(--accent)",
  } },
  /*
   * Phones (review UI-8): the floating card took a fifth of the screen. It
   * sits flush on the bottom edge instead, with less padding, tighter text
   * and the three buttons sharing one row.
   */
  { "@media (width < 810px)": {
    ".mk-cookie": {
      "inset-block-end": "0",
      "inset-inline": "0",
      "max-inline-size": "none",
      "gap": "0.5rem",
      "padding": "0.625rem 0.75rem calc(0.625rem + env(safe-area-inset-bottom))",
      "border-radius": "var(--radius-card) var(--radius-card) 0 0",
      "font-size": "0.8125rem",
      "line-height": "1.35",
    },
    ".mk-cookie-actions": { "flex-wrap": "nowrap" },
    ".mk-cookie-actions > .mk-btn": { "flex": "1 1 0", "min-inline-size": "0", "padding-inline": "0.5rem" },
  } },
];

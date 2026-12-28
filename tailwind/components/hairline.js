/*
 * Architectural 1px hairline-grid layouts (Holdfast alternating rows,
 * Gantryline intro + 2x2 micro-UI bento, and Feedbarn numbered alternating
 * steps). All logical properties, zero floating card clutter, zero arrows.
 */

export const hairlineStyles = [
  /* ── 0. Split Editorial Hero (Keyrack + ElevenLabs narrative hero) ─── */
  { ".mk-sh-hero": {
    "position": "relative",
    "overflow-x": "clip",
    "padding-block": "clamp(1.75rem, 3.5vw, 2.75rem) clamp(3rem, 6vw, 4.75rem)",
  } },
  { ".mk-sh-grid": {
    "display": "grid",
    "grid-template-columns": "minmax(0, 1fr) minmax(0, 1.18fr)",
    "gap": "clamp(2rem, 5vw, 4.5rem)",
    "align-items": "center",
  } },
  { "@media (width < 56rem)": {
    ".mk-sh-grid": {
      "grid-template-columns": "1fr",
    },
  } },
  { ".mk-sh-copy": {
    "display": "flex",
    "flex-direction": "column",
    "align-items": "flex-start",
  } },
  { ".mk-sh-title": {
    "margin": "0",
    "font-family": "var(--font-display)",
    "font-size": "var(--fs-display)",
    "font-weight": "var(--mk-weight-display)",
    "line-height": "1.18",
    "letter-spacing": "var(--g-hero-tracking)",
    "color": "var(--text)",
    "text-wrap": "balance",
  } },
  { "[dir=\"rtl\"] .mk-sh-title, :lang(ar).mk-sh-title": {
    "font-family": "var(--font-arabic)",
    "line-height": "var(--mk-lh-display-ar)",
    "letter-spacing": "0",
  } },
  { ".mk-sh-accent": {
    "color": "var(--mk-demo-pale)",
  } },
  { ".mk-sh-lead": {
    "margin-block": "1.25rem 0",
    "max-inline-size": "48ch",
    "font-size": "var(--fs-lead)",
    "line-height": "1.75",
    "color": "var(--text-muted)",
  } },
  { ".mk-sh-actions": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "gap": "0.875rem 1.25rem",
    "margin-block-start": "1.75rem",
  } },
  { ".mk-sh-note": {
    "margin": "0",
    "font-size": "var(--fs-eyebrow)",
    "line-height": "1.5",
    "color": "var(--text-muted)",
  } },
  /* ── Shared wrapper & headers ───────────────────────────────────────── */
  { ".mk-hl-section": {
    "padding-block": "clamp(2.5rem, 5vw, 4.25rem)",
  } },
  { ".mk-hl-section-first": {
    "padding-block-start": "clamp(1.25rem, 3vw, 2.25rem)",
    "padding-block-end": "clamp(2.5rem, 5vw, 4.25rem)",
  } },
  { ".mk-hl-head": {
    "max-inline-size": "44rem",
    "margin-block-end": "clamp(2rem, 4vw, 3rem)",
  } },
  { ".mk-hl-head-center": {
    "max-inline-size": "44rem",
    "margin-inline": "auto",
    "margin-block-end": "clamp(2rem, 4vw, 3rem)",
    "text-align": "center",
  } },
  { ".mk-hl-lead": {
    "margin-block": "1rem 0",
    "font-size": "var(--fs-lead)",
    "line-height": "1.7",
    "color": "var(--text-muted)",
  } },
  { ".mk-hl-lead strong": {
    "font-weight": "600",
    "color": "var(--text)",
  } },
  { ".mk-hl-pill": {
    "display": "inline-flex",
    "align-items": "center",
    "margin-block-end": "1rem",
    "padding-block": "0.25rem",
    "padding-inline": "0.75rem",
    "border-radius": "999px",
    "border": "1px solid var(--hairline-strong)",
    "background": "var(--surface-1)",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "color": "var(--text-secondary)",
  } },

  { ".mk-hl-row-copy .mk-hl-pill": {
    "color": "var(--text)",
    "background": "transparent",
    "padding": "0.12rem 0.55rem",
    "font-weight": "var(--mk-weight-text-medium)",
  } },
  { ".mk-hl-head-center .mk-h2, .mk-hl-head .mk-h2": {
    "text-wrap": "balance",
  } },
  { ".mk-hl-head-center .mk-hl-lead": {
    "text-wrap": "balance",
  } },
  { ".mk-hl-step-copy .mk-h3, .mk-hl-row-copy .mk-h3": {
    "font-size": "var(--fs-subhead)",
    "font-weight": "var(--mk-weight-card-title)",
    "line-height": "1.45",
    "text-wrap": "balance",
  } },
  { ".mk-hl-steps, .mk-hl-rows": {
    "list-style": "none",
    "padding": "0",
    "margin": "0",
  } },
  { ".mk-hl-example": {
    "inline-size": "100%",
    "background": "var(--surface-1)",
    "border": "1px solid var(--hairline-strong)",
    "border-radius": "1rem",
    "padding": "clamp(1rem, 1.8vw, 1.5rem)",
  } },
  { ".mk-hl-example-head": {
    "display": "flex",
    "align-items": "center",
    "gap": "0.55rem",
    "margin-block-end": "1rem",
    "font-size": "1rem",
  } },
  { ".mk-hl-example dl": {
    "display": "grid",
    "gap": "0.5rem",
  } },
  { ".mk-hl-example dl > div": {
    "display": "flex",
    "align-items": "baseline",
    "justify-content": "space-between",
    "gap": "1rem",
    "padding": "0.7rem 0.85rem",
    "border": "1px solid var(--hairline)",
    "border-radius": "0.5rem",
    "font-size": "var(--fs-ui)",
    "line-height": "1.6",
    "background": "var(--surface-0)",
  } },
  { ".mk-hl-example dt": {
    "color": "var(--text-secondary)",
    "flex": "none",
  } },
  { ".mk-hl-example dd": {
    "text-align": "end",
    "font-weight": "500",
    "overflow-wrap": "anywhere",
  } },
  { ".mk-hl-example dl[data-display]": {
    "grid-template-columns": "repeat(2, minmax(0, 1fr))",
  } },
  { ".mk-hl-example dl[data-display] > div": {
    "display": "grid",
    "justify-content": "stretch",
    "align-content": "start",
    "gap": "0.3rem",
    "padding": "0.65rem",
  } },
  { ".mk-hl-example dl[data-display] dd": {
    "text-align": "start",
  } },
  { ".mk-hl-example dl[data-display=swatches] span": {
    "block-size": "1.8rem",
    "border-radius": "0.25rem",
    "border": "1px solid var(--hairline)",
  } },
  { ".mk-hl-example dl[data-display=swatches] dd": {
    "font-variant-numeric": "tabular-nums",
    "font-size": "var(--fs-eyebrow)",
  } },

  /* ── 1. Holdfast alternating asymmetric hairline rows ───────────────── */
  { ".mk-hl-rows": {
    "border-block-start": "1px solid var(--hairline-strong)",
    "border-block-end": "1px solid var(--hairline-strong)",
  } },
  { ".mk-hl-row": {
    "display": "grid",
    "grid-template-columns": "minmax(0, 1fr) minmax(0, 1.42fr)",
    "border-block-start": "1px solid var(--hairline)",
  } },
  { ".mk-hl-row:first-child": {
    "border-block-start": "0",
  } },
  { ".mk-hl-row[data-flip=\"true\"]": {
    "grid-template-columns": "minmax(0, 1.42fr) minmax(0, 1fr)",
  } },
  { ".mk-hl-row-copy": {
    "display": "flex",
    "flex-direction": "column",
    "justify-content": "center",
    "align-items": "flex-start",
    "padding-block": "clamp(2rem, 4vw, 3.5rem)",
    "padding-inline": "clamp(1.25rem, 3vw, 2.75rem)",
    "border-inline-end": "1px solid var(--hairline)",
  } },
  { ".mk-hl-row[data-flip=\"true\"] .mk-hl-row-copy": {
    "order": "2",
    "border-inline-end": "0",
    "border-inline-start": "1px solid var(--hairline)",
  } },
  { ".mk-hl-row-media": {
    "display": "flex",
    "align-items": "center",
    "justify-content": "center",
    "padding-block": "clamp(1.75rem, 3.5vw, 3rem)",
    "padding-inline": "clamp(1.25rem, 3vw, 2.75rem)",
    "min-inline-size": "0",
  } },
  { ".mk-hl-row[data-flip=\"true\"] .mk-hl-row-media": {
    "order": "1",
  } },
  { "@media (width < 56rem)": {
    ".mk-hl-row, .mk-hl-row[data-flip=\"true\"]": {
      "grid-template-columns": "1fr",
    },
    ".mk-hl-row-copy, .mk-hl-row[data-flip=\"true\"] .mk-hl-row-copy": {
      "order": "1",
      "border-inline": "0",
      "padding-block": "2rem 1.25rem",
      "padding-inline": "0",
    },
    ".mk-hl-row-media, .mk-hl-row[data-flip=\"true\"] .mk-hl-row-media": {
      "order": "2",
      "padding-block": "0 2rem",
      "padding-inline": "0",
    },
  } },

  /* ── 2. Gantryline sticky intro + 2x2 hairline micro-UI bento ───────── */
  { ".mk-hl-bento": {
    "display": "grid",
    "grid-template-columns": "minmax(0, 1fr) minmax(0, 1.55fr)",
    "border-block-start": "1px solid var(--hairline-strong)",
    "border-block-end": "1px solid var(--hairline-strong)",
  } },
  { ".mk-hl-bento-intro": {
    "display": "flex",
    "flex-direction": "column",
    "justify-content": "center",
    "align-items": "flex-start",
    "padding-block": "clamp(2.25rem, 4.5vw, 3.75rem)",
    "padding-inline-end": "clamp(1.5rem, 3.5vw, 3rem)",
    "border-inline-end": "1px solid var(--hairline)",
  } },
  { ".mk-hl-bento-grid": {
    "display": "grid",
    "grid-template-columns": "repeat(2, minmax(0, 1fr))",
  } },
  { ".mk-hl-bento-cell": {
    "display": "flex",
    "flex-direction": "column",
    "padding-block": "clamp(1.75rem, 3vw, 2.5rem)",
    "padding-inline": "clamp(1.5rem, 2.75vw, 2.25rem)",
    "border-block-end": "1px solid var(--hairline)",
    "border-inline-end": "1px solid var(--hairline)",
    "transition": "background-color 200ms var(--mk-ease)",
  } },
  { ".mk-hl-bento-cell:hover": {
    "background": "color-mix(in oklab, var(--surface-1) 60%, transparent)",
  } },
  { ".mk-hl-bento-cell:nth-child(2n)": {
    "border-inline-end": "0",
  } },
  { ".mk-hl-bento-cell:nth-last-child(-n+2)": {
    "border-block-end": "0",
  } },
  { "@media (width < 60rem)": {
    ".mk-hl-bento": {
      "grid-template-columns": "1fr",
    },
    ".mk-hl-bento-intro": {
      "border-inline-end": "0",
      "border-block-end": "1px solid var(--hairline)",
      "padding-inline-end": "0",
    },
  } },
  { "@media (width < 38rem)": {
    ".mk-hl-bento-grid": {
      "grid-template-columns": "1fr",
    },
    ".mk-hl-bento-cell": {
      "border-inline-end": "0",
      "padding-inline": "0",
    },
    ".mk-hl-bento-cell:nth-last-child(-n+2)": {
      "border-block-end": "1px solid var(--hairline)",
    },
    ".mk-hl-bento-cell:last-child": {
      "border-block-end": "0",
    },
  } },

  /* Micro-UI widgets inside Gantryline bento cells */
  { ".mk-hl-mini": {
    "display": "flex",
    "flex-direction": "column",
    "justify-content": "center",
    "gap": "0.625rem",
    "min-block-size": "7.25rem",
    "margin-block-end": "1.25rem",
    "padding": "1rem 1.125rem",
    "border-radius": "14px",
    "background": "var(--surface-1)",
    "border": "1px solid var(--hairline-strong)",
  } },
  { ".mk-hl-mini-search": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "gap": "0.4rem",
    "padding": "0.45rem 0.65rem",
    "border-radius": "9px",
    "background": "var(--canvas)",
    "border": "1px solid var(--hairline)",
  } },
  { ".mk-hl-mini-chip": {
    "display": "inline-flex",
    "align-items": "center",
    "padding": "0.15rem 0.55rem",
    "border-radius": "6px",
    "background": "var(--surface-2)",
    "border": "1px solid var(--hairline-strong)",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "color": "var(--text)",
  } },
  { ".mk-hl-mini-meta": {
    "display": "flex",
    "align-items": "center",
    "justify-content": "space-between",
    "gap": "0.5rem",
    "font-size": "var(--fs-eyebrow)",
    "color": "var(--text-muted)",
  } },
  { ".mk-hl-mini-meta strong": {
    "font-weight": "600",
    "color": "var(--text)",
  } },
  { ".mk-hl-toggle-row": {
    "display": "flex",
    "align-items": "center",
    "justify-content": "space-between",
    "gap": "0.75rem",
    "font-size": "var(--fs-eyebrow)",
    "color": "var(--text-secondary)",
  } },
  { ".mk-hl-switch": {
    "position": "relative",
    "flex": "none",
    "inline-size": "2.1rem",
    "block-size": "1.2rem",
    "border-radius": "999px",
    "background": "var(--surface-2)",
    "border": "1px solid var(--hairline-strong)",
  } },
  { ".mk-hl-switch::after": {
    "content": "\"\"",
    "position": "absolute",
    "inset-block-start": "2px",
    "inset-inline-start": "2px",
    "inline-size": "0.85rem",
    "block-size": "0.85rem",
    "border-radius": "999px",
    "background": "var(--text-muted)",
  } },
  { ".mk-hl-switch[data-on=\"true\"]": {
    "background": "var(--accent)",
    "border-color": "transparent",
  } },
  { ".mk-hl-switch[data-on=\"true\"]::after": {
    "inset-inline-start": "auto",
    "inset-inline-end": "2px",
    "background": "var(--mk-on-deep)",
  } },
  { ".mk-hl-cell-title": {
    "margin": "0",
    "font-size": "var(--fs-body)",
    "font-weight": "600",
    "line-height": "1.4",
    "color": "var(--text)",
  } },
  { ".mk-hl-cell-body": {
    "margin-block": "0.45rem 0",
    "font-size": "var(--fs-ui)",
    "line-height": "1.65",
    "color": "var(--text-muted)",
  } },

  /* ── 3. Feedbarn numbered alternating hairline steps (01, 02, 03) ───── */
  { ".mk-hl-steps": {
    "border-block-start": "1px solid var(--hairline-strong)",
    "border-block-end": "1px solid var(--hairline-strong)",
  } },
  { ".mk-hl-step": {
    "display": "grid",
    "grid-template-columns": "repeat(2, minmax(0, 1fr))",
    "border-block-start": "1px solid var(--hairline)",
  } },
  { ".mk-hl-step:first-child": {
    "border-block-start": "0",
  } },
  { ".mk-hl-step-copy": {
    "display": "flex",
    "flex-direction": "column",
    "justify-content": "center",
    "align-items": "flex-start",
    "padding-block": "clamp(2.25rem, 4.5vw, 3.75rem)",
    "padding-inline": "clamp(1.25rem, 3.5vw, 3rem)",
    "border-inline-end": "1px solid var(--hairline)",
  } },
  { ".mk-hl-step[data-flip=\"true\"] .mk-hl-step-copy": {
    "order": "2",
    "border-inline-end": "0",
    "border-inline-start": "1px solid var(--hairline)",
  } },
  { ".mk-hl-step-media": {
    "display": "flex",
    "align-items": "center",
    "justify-content": "center",
    "padding-block": "clamp(2rem, 4vw, 3.25rem)",
    "padding-inline": "clamp(1.25rem, 3.5vw, 3rem)",
    "min-inline-size": "0",
  } },
  { ".mk-hl-step[data-flip=\"true\"] .mk-hl-step-media": {
    "order": "1",
  } },
  { ".mk-hl-step-num": {
    "display": "block",
    "margin-block-end": "1rem",
    "font-family": "var(--font-display)",
    "font-size": "clamp(2.8rem, 5.4vw, 4rem)",
    "font-weight": "700",
    "line-height": "1",
    "font-variant-numeric": "tabular-nums",
    "color": "var(--canvas)",
    "paint-order": "stroke fill",
    "-webkit-text-stroke": "2.5px color-mix(in srgb, var(--text) 45%, var(--canvas))",
  } },
  { "@media (width < 54rem)": {
    ".mk-hl-step": {
      "grid-template-columns": "1fr",
    },
    ".mk-hl-step-copy, .mk-hl-step[data-flip=\"true\"] .mk-hl-step-copy": {
      "order": "1",
      "border-inline": "0",
      "padding-block": "2rem 1.25rem",
      "padding-inline": "0",
    },
    ".mk-hl-step-media, .mk-hl-step[data-flip=\"true\"] .mk-hl-step-media": {
      "order": "2",
      "padding-block": "0 2rem",
      "padding-inline": "0",
    },
  } },
];

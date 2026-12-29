export const layoutStyles = [
  /* Layout primitives and the screen-reader-only utility. Registered by tailwind.config.js, in order. */
  /* ── Layout primitives ───────────────────────────────────────────────────── */
  /*
   * The page gutter.
   *
   * 20px on a phone and not less: the hero's two CTAs stack at that width and a
   * tighter gutter makes them read as full-bleed bars rather than buttons.
   */
  { ".mk-container": {
    "width": "100%",
    /* 1100px with a 20px gutter — the design system's website container. The
     previous 1180/28 pair was measured off the reference crops; the system
     now decides this, and the reference governs layout only. */
    "max-inline-size": "var(--mk-container)",
    "margin-inline": "auto",
    "padding-inline": "var(--mk-gutter)",
  } },
  /* Vertical rhythm between top-level sections: 100px at full width. */
  /* 88 → 136. The sub-pages' section, kept in step with the homepage's `Band`,
   which went to a 168px top end on 6 Nov 2026 for the same reason: the page
   had grown denser than the design file and its sections had stopped reading
   as separate things. Shorter than Band's, because these sections are
   shorter. */
  { ".mk-section": {
    "padding-block": "clamp(3.75rem, 7.5vw, 6.75rem)",
  } },
  /*
   * Prose measure.
   *
   * `ch` rather than `rem`, because the comfortable line length is a function of
   * the glyphs, and Arabic at the same point size fits fewer characters per line
   * than Latin. One value, two scripts, both readable.
   */
  { ".mk-measure": {
    "max-inline-size": "62ch",
  } },
  /* ── Screen-reader-only, for the skip link and icon-button labels ────────── */
  { ".mk-sr-only": {
    "position": "absolute",
    "inline-size": "1px",
    "block-size": "1px",
    "padding": "0",
    "overflow": "hidden",
    "clip-path": "inset(50%)",
    "white-space": "nowrap",
    "border": "0",
  } },
  /*
   * The skip link, when it is focused.
   *
   * It is the first tab stop on every page and it was hidden in every state,
   * including the one it exists for: a keyboard user tabbed onto a control they
   * could not see, pressed Enter, and the page jumped with no explanation.
   * Revealing it on focus is the whole point of the pattern.
   *
   * `:focus-visible` rather than `:focus`, so it never appears for a mouse.
   */
  { ".mk-sr-only:focus-visible": {
    "inline-size": "auto",
    "block-size": "auto",
    "clip-path": "none",
    "inset-block-start": "0.5rem",
    "inset-inline-start": "0.5rem",
    "z-index": "100",
    "border-radius": "var(--mk-r-button)",
    "background": "var(--solid)",
    "color": "var(--solid-ink)",
    "padding": "0.5rem 1rem",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
  } },
];

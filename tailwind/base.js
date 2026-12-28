export const baseStyles = [
  /* Element defaults. Registered by tailwind.config.js, in order. */
  { "*": {
    "box-sizing": "border-box",
  } },
  { "html": {
    /* The in-page anchors (the hero's "see how it works" jumps to the path
     chooser) need to clear the sticky header. */
    "scroll-behavior": "smooth",
    "scroll-padding-block-start": "5rem",
    "-webkit-text-size-adjust": "100%",
    /*
     * The page is dark and only dark, so the UA is told once: form controls,
     * scrollbars and the overscroll gutter all come back dark instead of
     * being light rectangles on a near-black page.
     */
    "color-scheme": "dark",
    /*
     * A gutter that is always there. The brief asks for it by name, and the
     * reason is that several sections are exactly tall enough to gain or lose
     * a scrollbar as a reveal finishes -- without this the whole page shifts
     * sideways by the scrollbar's width when it does.
     */
    "scrollbar-gutter": "stable",
  } },
  { "@media (prefers-reduced-motion: reduce)": {
    "html": {
      "scroll-behavior": "auto",
    },
  } },
  { "body": {
    "margin": "0",
    "min-height": "100%",
    "background": "var(--canvas)",
    "color": "var(--text)",
    "font-family": "var(--font-site)",
    "-webkit-font-smoothing": "antialiased",
    /* Inter's alternate glyph set, exactly the four the design system names:
     single-storey a, tailed l, alternate 1, flat-top 3. They warm Inter up
     where it sits beside Arabic. Arabic faces ignore features they don't
     ship. ss03/ss07 were dropped — see MARKYOS-DESIGN-SYSTEM.md §5. */
    "font-feature-settings": "var(--mk-features)",
    /*
     * 18px on desktop, which is the brief's body base and two steps up from
     * the 16 the light page used. It is a token so the one number is also
     * what `--fs-body` hands to every component that asks for body size.
     */
    "font-size": "var(--fs-body)",
    "line-height": "1.55",
  } },
  /*
   * The selection colour is the accent.
   *
   * One of the few places the brief lets the blue touch type, and it is safe
   * there because the blue is the *ground* behind the selected words, with
   * white on top of it -- about 8.6:1.
   */
  { "::selection": {
    "background": "var(--primary)",
    "color": "var(--primary-foreground)",
  } },
  /* The same stack serves both scripts, including mixed-language lines. */
  { "body:lang(ar), [dir=\"rtl\"]": {
    "line-height": "var(--mk-lh-text-ar)",
  } },
  { "button, input, select, textarea, optgroup, option": {
    "font-family": "inherit",
    "font-feature-settings": "inherit",
  } },
  { "h1, h2, h3": {
    "font-family": "var(--font-site)",
    "text-wrap": "balance",
    "margin": "0",
  } },
  { "h1": { "letter-spacing": "var(--g-hero-tracking)" } },
  { "h2": { "letter-spacing": "var(--g-h2-tracking)" } },
  { "h3": { "letter-spacing": "-0.01em" } },
  /* Arabic display copy: always set in Thmanya Sans (never Inter Fallback / Arial),
   never tracked — tracking breaks the joins between letters — and 1.3 leading. */
  { "[dir=\"rtl\"] :where(h1, h2, h3), :lang(ar):where(h1, h2, h3)": {
    "font-family": "var(--font-arabic)",
    "letter-spacing": "0",
    "line-height": "var(--mk-lh-display-ar)",
  } },
  { "p": {
    "text-wrap": "pretty",
    "margin": "0",
  } },
  { "a": {
    "color": "inherit",
    "text-decoration": "none",
  } },
  /*
   * One visible focus ring for the whole site.
   *
   * `:focus-visible`, so it appears for a keyboard and not for a mouse click,
   * and on an outline rather than a box-shadow so it is never clipped by an
   * ancestor's overflow.
   */
  { ":where(a, button, input, textarea, select, summary, [tabindex]):focus-visible": {
    /* Blue, because focus is light — not `--accent-text`, which is now white
     and would be invisible as a ring against white type. */
    // --mk-blue-ink, the accent solved for a dark ground: --accent itself is
    // 2.76:1 on the canvas, under the 3:1 a focus indicator needs (WCAG
    // 1.4.11, landing review A11Y-2).
    "outline": "2px solid var(--mk-blue-ink)",
    "outline-offset": "2px",
    "border-radius": "var(--mk-r-chip)",
  } },
];

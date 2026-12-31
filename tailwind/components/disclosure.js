export const disclosureStyles = [
  /* Disclosures. Registered by tailwind.config.js, in order. */
  /* ── Disclosures open and close ──────────────────────────────────────────
   *
   * Every `<details>` on this site — the FAQ, the FAQ on the data-driven
   * pages, and the two accordions in the phone menu — slides rather than
   * snapping. The FAQ was the clearest place the page read as static: a
   * question either had its answer under it or did not, with no moment in
   * between, so nothing told the reader their click had done anything.
   *
   * ── Why this is CSS and the mechanism is still `<details>` ───────────────
   *
   * The design file builds the FAQ as nine buttons driving a
   * `grid-template-rows` transition, which needs JavaScript. An FAQ built from
   * `useState` is invisible to the search engine it exists to feed, is not
   * findable with the browser's own find, and does not open before a script
   * loads. `::details-content` is the part of the platform that makes the
   * native element animatable, and `interpolate-size: allow-keywords` is what
   * lets a height of `auto` be a transition endpoint — so the look is the
   * design file's and the mechanism is still the platform's.
   *
   * `content-visibility` has to transition too, with `allow-discrete`: it is
   * what keeps the answer painted while the box is collapsing instead of
   * vanishing on the first frame and leaving an empty box to animate.
   *
   * Guarded twice. A browser without `::details-content` gets the instant
   * open it has today, which is a working disclosure; a reader who asked for
   * no motion gets the same.
   */
  { "@media (prefers-reduced-motion: no-preference)": {
    "@supports selector(::details-content) and (interpolate-size: allow-keywords)": {
      ":root": {
        "interpolate-size": "allow-keywords",
      },
      "details::details-content": {
        "block-size": "0",
        "overflow": "clip",
        "transition": "block-size 240ms var(--mk-ease),\n        content-visibility 240ms allow-discrete",
      },
      "details[open]::details-content": {
        "block-size": "auto",
      },
    },
  } },
  { "@media (hover: hover) and (pointer: fine)": {
    ".mk-faq-summary:hover > :last-child": {
      "color": "var(--mk-text-1)",
      "background-color": "var(--mk-hover)",
      "border-radius": "50%",
      "box-shadow": "0 0 0 6px var(--mk-hover)",
    },
  } },
];

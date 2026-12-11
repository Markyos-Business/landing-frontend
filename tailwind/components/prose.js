export const proseStyles = [
  /* The article body. Registered by tailwind.config.js, in order. */
  /* ── Article body ─────────────────────────────────────────────────────────
   *
   * Styling for whatever an editor writes in the CMS. Scoped to `.mk-prose` and
   * applied by descendant selector, because the markup is produced by the rich
   * text renderer and cannot carry classes of its own.
   *
   * Everything here is spacing, measure and colour from tokens. No font sizes
   * invented: headings inherit the display family and the body ramp, so an
   * article reads as part of the site rather than as a document pasted into it.
   */
  { ".mk-prose": {
    "color": "var(--text-secondary)",
    "font-size": "var(--fs-lead)",
    "line-height": "1.75",
  } },
  { ".mk-prose > * + *": {
    "margin-block-start": "1.25em",
  } },
  { ".mk-prose h2, .mk-prose h3, .mk-prose h4": {
    "color": "var(--text)",
    "font-family": "var(--font-display)",
    "line-height": "1.25",
    /* Overridden for Arabic just below — see that rule for why it has to be
     repeated here rather than inherited. */
    /* More space above a heading than below it, so a heading belongs to the
     text that follows rather than floating between two blocks. */
    "margin-block-start": "2em",
    "margin-block-end": "0.6em",
  } },
  /*
   * An article heading written in Arabic.
   *
   * `.mk-prose h2` sets `--font-display` in this layer, and the `:lang(ar)`
   * rule in the base layer cannot reach it: a later layer wins regardless of
   * specificity. Every heading in every Arabic article was therefore set in
   * the Latin stack, which has no Arabic glyphs and falls through to Arial.
   *
   * Body copy in the same articles was never affected — it inherits, and
   * nothing in this layer re-declares a family for it.
   *
   * `:is()` and not `:where()`: `.mk-prose h2` is (0,1,1), and a selector
   * built from `:where()` contributes nothing to specificity, so the first
   * attempt at this rule computed to (0,1,0) and lost silently. `:lang(ar)
   * .mk-prose :is(h2, h3, h4)` is (0,2,1) and wins.
   */
  { ":lang(ar) .mk-prose :is(h2, h3, h4)": {
    "font-family": "var(--font-arabic)",
    "letter-spacing": "0",
    "line-height": "var(--mk-lh-display-ar)",
  } },
  { ".mk-prose h2": {
    "font-size": "1.625rem",
  } },
  { ".mk-prose h3": {
    "font-size": "1.3125rem",
  } },
  { ".mk-prose h4": {
    "font-size": "1.125rem",
  } },
  /* White and underlined, not coloured. The underline is the affordance; blue
   arrives on hover, which is the one place this site uses it as ink. */
  { ".mk-prose a": {
    "color": "var(--text)",
    "text-decoration": "underline",
    "text-underline-offset": "0.2em",
    /* Blue arrives over the site's hover duration rather than at once. */
    "transition": "color var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-prose a:hover": {
    "color": "var(--accent)",
  } },
  { ".mk-prose strong": {
    "color": "var(--text)",
    "font-weight": "500",
  } },
  { ".mk-prose ul, .mk-prose ol": {
    /* Logical, so the markers sit on the correct side in Arabic. */
    "padding-inline-start": "1.5em",
  } },
  { ".mk-prose li + li": {
    "margin-block-start": "0.4em",
  } },
  { ".mk-prose ul": {
    "list-style": "disc",
  } },
  { ".mk-prose ol": {
    "list-style": "decimal",
  } },
  { ".mk-prose blockquote": {
    "border-inline-start": "2px solid var(--mk-line-strong)",
    "padding-inline-start": "1.25em",
    "margin-inline": "0",
    "color": "var(--text-muted)",
  } },
  { ".mk-prose hr": {
    "border": "0",
    "border-block-start": "1px solid var(--hairline-strong)",
    "margin-block": "2.5em",
  } },
  { ".mk-prose img": {
    "max-inline-size": "100%",
    "height": "auto",
    "border-radius": "var(--radius-card)",
  } },
  { ".mk-prose code": {
    "background": "var(--surface-2)",
    "border-radius": "4px",
    "padding": "0.15em 0.4em",
    "font-family": "var(--font-mono)",
    "font-size": "0.9em",
  } },
  { ".mk-prose pre": {
    "background": "var(--surface-2)",
    "border": "1px solid var(--hairline)",
    "border-radius": "var(--radius-widget)",
    "padding": "1em 1.25em",
    "overflow-x": "auto",
    /* Code is left-to-right even on an Arabic page. */
    "direction": "ltr",
    "text-align": "start",
  } },
  { ".mk-prose pre code": {
    "background": "none",
    "padding": "0",
  } },
  /*
   * Tables in an article.
   *
   * Rows separated by hairlines, no vertical rules, no fill except on the
   * header — the same way every other table on the site is drawn, and the
   * reason `src/components/ui/composites/RichText.tsx` maps the three table nodes
   * itself: Lexical's default converter writes `border:1px solid #ccc` inline
   * on every cell, which is a raw hex and beats anything written here.
   *
   * The wrapper scrolls. A comparison table has three columns of prose and is
   * the one thing in an article that cannot stack on a phone, so it swipes
   * sideways instead of forcing a two-word column.
   */
  { ".mk-prose-table": {
    "margin-block": "1.5em",
    "overflow-x": "auto",
    /* The scroll container is also a focus scroller, so it must be reachable
     by keyboard — otherwise the far column cannot be read without a mouse. */
    "scrollbar-width": "thin",
  } },
  { ".mk-prose table": {
    "inline-size": "100%",
    "min-inline-size": "32rem",
    "border-collapse": "collapse",
    "font-size": "var(--fs-body)",
  } },
  { ".mk-prose th, .mk-prose td": {
    "border-block-end": "1px solid var(--hairline)",
    "padding-block": "0.7em",
    "padding-inline": "0.9em",
    "text-align": "start",
    "vertical-align": "top",
  } },
  { ".mk-prose th": {
    "font-weight": "500",
    "color": "var(--text)",
  } },
  /* The head rule is the stronger one: it is the line that says where the
   data starts. */
  { ".mk-prose thead th, .mk-prose tr:first-child th": {
    "border-block-end": "1px solid var(--hairline-strong)",
  } },
  /* A cell holds paragraphs, because that is how Lexical stores it. They must
   not inherit the prose block spacing or every row grows an empty line. */
  { ".mk-prose :is(th, td) > p": {
    "margin": "0",
  } },
  { ".mk-prose :is(th, td) > p + p": {
    "margin-block-start": "0.4em",
  } },
  /*
   * On a phone the table stacks (10 Dec 2026).
   *
   * Sideways scrolling hid the second column off the screen with nothing to
   * say it was there, and on a comparison page that was the column the
   * reader came for. Each row becomes a block: its first cell is the row's
   * title, and every value under it is introduced by its column's name,
   * which RichText copies onto the cell as `data-label`. The head row is
   * then redundant on screen and kept for screen readers only.
   */
  { "@media (width < 40rem)": {
    ".mk-prose-table": {
      "overflow-x": "visible",
    },
    ".mk-prose table, .mk-prose tbody, .mk-prose tr, .mk-prose :is(th, td)": {
      "display": "block",
      "min-inline-size": "0",
    },
    ".mk-prose tr[data-head]": {
      "position": "absolute",
      "inline-size": "1px",
      "block-size": "1px",
      "overflow": "hidden",
      "clip-path": "inset(50%)",
    },
    ".mk-prose tr": {
      "padding-block": "0.9em",
      "border-block-end": "1px solid var(--hairline)",
    },
    ".mk-prose :is(th, td)": {
      "border": "0",
      "padding": "0",
    },
    ".mk-prose tr > :first-child": {
      "margin-block-end": "0.5em",
      "font-weight": "500",
      "color": "var(--text)",
    },
    ".mk-prose td + td, .mk-prose th + td": {
      "margin-block-start": "0.35em",
    },
    ".mk-prose tr > :not(:first-child)[data-label]::before": {
      "content": "attr(data-label)",
      "display": "block",
      "font-size": "var(--fs-eyebrow)",
      "font-weight": "500",
      "color": "var(--text-muted)",
    },
  } },
];

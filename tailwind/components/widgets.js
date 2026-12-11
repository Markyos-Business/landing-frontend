export const widgetsStyles = [
  /* Spark, the station dial and the switch. Registered by tailwind.config.js, in order. */
  /*
   * The cursor light on a primary CTA.
   *
   * The mechanism and all three of the resting values live in
   * `src/components/ui/primitives/Spark.tsx`; this is what they paint. Three custom properties
   * arrive from there and nothing else does:
   *
   *   --mk-spark-x       the light's offset from the pill's centre, in px, on
   *                      the SCREEN's x-axis — a reflection follows the hand,
   *                      not the reading direction
   *   --mk-spark-plus    how lit the edge at +x is, 0 to 1
   *   --mk-spark-minus   …and the edge at -x
   *
   * They are declared here with their resting values, so a CTA is already lit
   * before any JavaScript runs and stays lit if none ever does. `plus`/`minus`
   * rather than the two words for the ends of the x-axis because those two words
   * are what `check:design`'s physical-properties rule is looking for, and a
   * custom property named after one of them would read as the bug the rule
   * exists to catch.
   *
   * ── The palette is transposed, not borrowed ───────────────────────────────
   *
   * The reference is warm orange: rgba(255,137,100,.2) into #CD3100 on the wide
   * ring, rgba(255,177,153,…) into #FF7950 on the middle one, and a white hot
   * spot at 92% of the crisp one. That is the one palette `check:design` fails
   * outright, and this site has a single accent which is defined as light —
   * #0099FF core into #0055FF falloff, §8. Each stop moves to its opposite
   * number on that ramp and nothing else changes, so the hot spot and the
   * falloff land exactly where the reference put them.
   */
  { ".mk-spark": {
    "position": "relative",
    "display": "inline-flex",
    /* The rings sit at a negative z-index and the glint at a positive one, both
     against the pill — so the pill and its light have to be one layer. */
    "isolation": "isolate",
    "--mk-spark-x": "0px",
    "--mk-spark-plus": "1",
    "--mk-spark-minus": "0",
    /*
     * How lit, as against which edge.
     *
     * 0.42 is the resting value and `Spark.tsx` brings it to 1 under the
     * cursor. It is declared rather than assumed because the resting state has
     * to be right before any script runs and on every device where none ever
     * does — a coarse pointer gets no listeners at all, so this value is the
     * whole effect there.
     */
    "--mk-spark-gain": "0.42",
  } },
  { "[dir=\"rtl\"] .mk-spark": {
    /* At rest the gleam is under the arrow, and the arrow flips. */
    "--mk-spark-plus": "0",
    "--mk-spark-minus": "1",
  } },
  /*
   * The pill takes the wrapper's width, not its own label's.
   *
   * In `.mk-doors` the wrapper is the grid item, so it is the thing stretched to
   * the pair's shared track. Without this the pill inside it shrink-wraps its
   * label again and the two doors go back to being different widths — which is
   * the exact thing `.mk-doors` was written to stop.
   */
  { ".mk-spark > :where(a, button)": {
    "inline-size": "100%",
    /*
     * The pill is the box the glint is measured and layered against.
     *
     * The glint is a pseudo-element of the pill rather than a span beside it,
     * because it has to sit between the pill's own fill and its label — above
     * one, below the other. `position` gives it the box; `isolation` gives it a
     * stacking context of the pill's own, so `z-index: -1` means "behind the
     * label" and not "behind everything including the fill". `.mk-btn` already
     * isolates; the landing design's inline-styled pill does not, and both go
     * through here.
     */
    "position": "relative",
    "isolation": "isolate",
  } },
  /* …and the wrapper itself fills its parent. See `full` in Spark.tsx. */
  { ".mk-spark-full": {
    "inline-size": "100%",
  } },
  /*
   * One edge ring, in three layers.
   *
   * Each layer is the gradient-border trick: a transparent border with a
   * `padding-box` fill of nothing and a `border-box` fill of the ramp, so the
   * gradient paints in the border and the pill shows through the middle. Widths
   * and blurs are the reference's — 3px at 15px of blur for the bloom, 2px at
   * 7px for the body, 1px crisp for the filament.
   *
   * `border-radius` is the pill token rather than `inherit`: every CTA this is
   * applied to is a pill, and inheriting from the wrapper would mean the wrapper
   * had to carry a radius it does not otherwise need.
   */
  { ".mk-spark-edge": {
    "position": "absolute",
    "z-index": "-1",
    "inset": "-4.5px",
    "border": "1px solid transparent",
    "border-radius": "var(--radius-pill)",
    "background": "linear-gradient(transparent, transparent) padding-box,\n    linear-gradient(\n        103.7deg,\n        rgba(0, 153, 255, 0.1) 38.66%,\n        rgba(51, 181, 255, 0.1) 68.55%,\n        #33b5ff 85.01%,\n        #ffffff 92.12%\n      )\n      border-box",
    "pointer-events": "none",
  } },
  /* The bloom: the widest, softest layer, and the only one visible from far. */
  { ".mk-spark-edge::before": {
    "content": "\"\"",
    "position": "absolute",
    "inset": "-3px",
    "border": "3px solid transparent",
    "border-radius": "inherit",
    "background": "linear-gradient(transparent, transparent) padding-box,\n    linear-gradient(91.88deg, rgba(0, 153, 255, 0.2) 46.45%, #0055ff 98.59%) border-box",
    "filter": "blur(15px)",
  } },
  /* The body, between the bloom and the filament. */
  { ".mk-spark-edge::after": {
    "content": "\"\"",
    "position": "absolute",
    "inset": "-2px",
    "border": "2px solid transparent",
    "border-radius": "inherit",
    "background": "linear-gradient(transparent, transparent) padding-box,\n    linear-gradient(\n        91.96deg,\n        rgba(51, 181, 255, 0) 6.11%,\n        rgba(51, 181, 255, 0.2) 53.57%,\n        #0099ff 93.6%\n      )\n      border-box",
    "filter": "blur(7px)",
  } },
  { ".mk-spark-edge-plus": {
    "opacity": "calc(var(--mk-spark-plus) * var(--mk-spark-gain))",
  } },
  /*
   * …and the same ring mirrored, so there is one ramp to keep in step.
   *
   * `scale` and not a `transform`, because a transform here would have to carry
   * the centring translate too and the two would then have to be written
   * together at every change.
   */
  { ".mk-spark-edge-minus": {
    "opacity": "calc(var(--mk-spark-minus) * var(--mk-spark-gain))",
    "scale": "-1 1",
  } },
  /*
   * The specular inside the pill.
   *
   * Two radial gradients whose own `at` coordinate is the light's position, so
   * moving it repaints one element and there is no layout in the loop at all.
   *
   * ── Why it is dark, and why it is behind the label ────────────────────────
   *
   * The reference's light is near-white at its core and that is correct there:
   * its pill is light grey with #5A250A type on it, so brightening the ground
   * under dark ink raises the contrast. This pill is the inverse — near-black
   * with a white label — and the same light does the opposite. Measured, the
   * first port of it put the label's ground at rgb(253,254,254) with the cursor
   * resting mid-pill, which is white on white: 1.01:1, on the one spot a reader
   * aiming at the label actually puts the pointer.
   *
   * Two things follow. The light is behind the label, as a pseudo-element of
   * the pill, rather than an overlay blended over it — at this alpha an overlay
   * would tint the type as well as its ground. And it is capped at the deep end
   * of the ramp rather than the bright one: white needs 4.5:1 at this size,
   * which is a ground no lighter than L=0.183, so #0099FF (L=0.26) is out and
   * #0055FF (L=0.137) is in. §8 calls #0055FF the falloff; on a near-black fill
   * it is the whole range there is.
   *
   * No blend mode. `plus-lighter` was how the first version got its glow and it
   * is also how it got past review in my head — the sum of two colours is hard
   * to hold in mind, and what reached the label was not what I expected. These
   * stops are the colours that land, so the arithmetic above can be checked
   * against them.
   */
  { ".mk-spark-glint > :where(a, button)::before": {
    "content": "\"\"",
    "position": "absolute",
    "z-index": "-1",
    "inset": "0",
    "border-radius": "inherit",
    "opacity": "var(--mk-spark-gain)",
    /*
     * Sized to the pill, not in rem.
     *
     * The reference's light is 121px across a button about 200px wide, so it is
     * a proportion and not a measurement — and writing it as one broke the
     * header's 92px pill, which is smaller than a 61px radius in every
     * direction and so was washed corner to corner. Measured: 2.91:1 for white
     * on it, where the 215px hero pills were fine. A percentage keeps the dark
     * ends of a small pill dark.
     */
    "background": "radial-gradient(\n      42% 135% at calc(50% + var(--mk-spark-x)) 50%,\n      rgba(0, 85, 255, 0.52) 3.5%,\n      rgba(0, 85, 255, 0.26) 49%,\n      rgba(0, 85, 255, 0) 92.5%\n    ),\n    radial-gradient(\n      72% 190% at calc(50% + var(--mk-spark-x)) 50%,\n      rgba(0, 68, 204, 0.34) 29%,\n      rgba(0, 85, 255, 0.13) 60.71%,\n      rgba(0, 85, 255, 0) 100%\n    )",
    "pointer-events": "none",
  } },
  /*
   * …and less of it in the header.
   *
   * The light is a proportion of the pill, which is what keeps a small pill's
   * ends dark — but the header's is 92×40, and a proportion that leaves room on
   * a 215px pill still reaches corner to corner on that one. White on it
   * measured 4.56:1 against a 4.5:1 requirement: passing, with nothing in hand.
   * A ratio that close is a ratio that a font-rendering change can take away,
   * and this is the one CTA on every page of the site.
   */
  { ".mk-spark-glint > .mk-btn-sm::before": {
    "opacity": "calc(0.58 * var(--mk-spark-gain))",
  } },
  /*
   * The journey dial.
   *
   * Seven stops stacked as display words with one lit, its tool and its
   * breakage beside it, and a fine tick rail down each edge. What it replaced
   * and what it declines to take from the reference are in
   * `src/components/public/home/StationDial.tsx`; this is the paint.
   *
   * ── The ghosted stops are darker than the reference's ─────────────────────
   *
   * The reference sets its unlit words at something near 15% ink, which on this
   * ground measures about 1.2:1. They are not decoration — they are the seven
   * stages, the content of the section — so they are held to WCAG's 3:1 for
   * large text. Solving it: the ground is #F7F8FA at L=0.930, so the ink may be
   * no lighter than L=0.277, which is a blended channel of 143 and therefore
   * #0B0B0F at 44%. 46% is used, which measures 3.1:1.
   *
   * The drama survives it. What carries the effect is the distance between lit
   * and unlit, and lit is full ink at 17:1 — five and a half times the contrast
   * of its neighbours, on type this size.
   */
  { ".mk-dial": {
    "position": "relative",
    "display": "grid",
    "margin": "0",
    /*
     * Room at the start edge for the tick, and at both edges for the rails.
     *
     * The lit tick is 24px and sits 14px clear of the word, so the gutter has
     * to hold 38px before the type begins; the rails take 14px at the very
     * edge. 44px is the floor at which those two do not touch.
     */
    "padding-inline": "clamp(2.75rem, 4vw, 4rem)",
  } },
  /*
   * The rails.
   *
   * Decorative and inert, and the one thing here that is purely borrowed: a
   * ruler down each edge that makes the stack read as something being measured
   * rather than a list that happens to be big. They are the first thing to go
   * on a phone, where there is no margin to spend on them.
   */
  { ".mk-dial::before, .mk-dial::after": {
    "content": "\"\"",
    "position": "absolute",
    "inset-block": "0",
    "inline-size": "0.875rem",
    "background": "repeating-linear-gradient(\n    to bottom,\n    rgba(255, 255, 255, 0.22) 0 1px,\n    transparent 1px 9px\n  )",
    "pointer-events": "none",
  } },
  { ".mk-dial::before": {
    "inset-inline-start": "0",
  } },
  { ".mk-dial::after": {
    "inset-inline-end": "0",
  } },
  /* One stop. The row is as tall as the type wants, with room around it. */
  { ".mk-dial > div": {
    "position": "relative",
    "display": "flex",
    "align-items": "center",
    "min-block-size": "clamp(3.5rem, 6.4vw, 5.25rem)",
  } },
  { ".mk-dial dt": {
    "margin": "0",
  } },
  /*
   * The stop's tick.
   *
   * Outside the row's content box, in the gutter — `inset-inline-end: 100%`
   * puts its end edge against the row's start edge in either direction, and
   * the margin is the gap.
   *
   * It began as a flex item inside the `dt`, before the word, which is simpler
   * and was wrong: 10px of marker plus 24px of gap is 34px of inline space
   * before the Arabic starts, and `check:bidi` reported all seven stops as
   * Arabic laid out from the left. It was not wrong about the measurement —
   * the text genuinely did not start where its own content box started — and a
   * decoration that pushes the content it marks is worth catching. It also
   * read better once moved: the words now line up on one edge instead of each
   * being indented past a marker.
   */
  { ".mk-dial > div::before": {
    "content": "\"\"",
    "position": "absolute",
    "inset-block-start": "50%",
    "inset-inline-end": "100%",
    "margin-inline-end": "0.875rem",
    "translate": "0 -50%",
    "inline-size": "0.625rem",
    "block-size": "2px",
    "background": "rgba(255, 255, 255, 0.22)",
    "transition": "inline-size var(--mk-dur-base) var(--mk-ease),\n    block-size var(--mk-dur-base) var(--mk-ease),\n    background-color var(--mk-dur-base) var(--mk-ease)",
  } },
  { ".mk-dial [data-on]::before": {
    "inline-size": "1.5rem",
    "block-size": "3px",
    "background": "var(--mk-blue-deep)",
  } },
  /*
   * The stop's name.
   *
   * A <button> so it can be reached without a mouse, stripped of every button
   * affordance: it is the word, and the light is the state.
   */
  { ".mk-dial-term": {
    "display": "block",
    "margin": "0",
    "padding": "0",
    "border": "0",
    "background": "none",
    "font-family": "inherit",
    "font-size": "clamp(1.875rem, 4.6vw, 3.5rem)",
    "font-weight": "500",
    "line-height": "1.14",
    "letter-spacing": "0",
    "text-align": "start",
    /* The unlit stop. `--text-muted` is solved for this ground at about
       6.9:1; the old value was #0B0B0F at 46%, which on a near-black page
       is black on black -- "Discovery" and "Inspiration" were rendering
       invisible. */
    "color": "var(--text-muted)",
    "cursor": "pointer",
    "transition": "color var(--mk-dur-base) var(--mk-ease)",
  } },
  { ".mk-dial [data-on] .mk-dial-term": {
    /* ...and the lit one, which was the darkest ink on the page. */
    "color": "var(--text)",
  } },
  /*
   * What the stop costs you, beside the word.
   *
   * Absolutely positioned and centred on its own row, which is what keeps the
   * copy attached to the lit word without any row changing height when the
   * light moves. All seven are in the document and only the lit one is painted.
   */
  { ".mk-dial dd": {
    "position": "absolute",
    "inset-block-start": "50%",
    /*
     * Just clear of the longest stop, not halfway across the section.
     *
     * «الكتابة اليومية» is the widest word and runs about 310px at the top of
     * the clamp, so the copy starts at 40% of the measure — past every stop,
     * and close enough that it reads as attached to the lit one. At 54% it was
     * separated from its word by a third of the section, with the void sitting
     * exactly where the eye travels between them.
     */
    /*
     * Past the longest stop, measured — not at a percentage tuned to one
     * language's word lengths.
     *
     * `--mk-dial-word` is the widest term's rendered width, set on the list
     * by StationDial.tsx. `max()` keeps the 40% that the Arabic was tuned to
     * whenever the words are short enough for it, so that layout does not
     * move, and pushes the panel out when they are not.
     *
     * It had to: 40% was chosen against «الكتابة اليومية», 311px wide at the
     * top of the clamp. "Everyday writing" is 448px at the same size, so the
     * English lit word ran under its own copy at every width from 768 up —
     * by 52px at 1600. A percentage cannot know how long a word is.
     */
    "--mk-dial-gap": "clamp(2rem, 4vw, 4rem)",
    "--mk-dial-x": "max(40%, calc(var(--mk-dial-word, 0px) + var(--mk-dial-gap)))",
    "inset-inline-start": "var(--mk-dial-x)",
    "inline-size": "min(23rem, calc(100% - var(--mk-dial-x) - 1rem))",
    "translate": "0 -50%",
    "margin": "0",
    "display": "flex",
    "flex-direction": "column",
    "font-size": "var(--fs-ui)",
    "opacity": "0",
    "pointer-events": "none",
    "transition": "opacity var(--mk-dur-base) var(--mk-ease)",
  } },
  { ".mk-dial [data-on] dd": {
    "opacity": "1",
  } },
  { ".mk-dial-label": {
    "margin-block-end": "5px",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "color": "var(--text-faint)",
  } },
  { ".mk-dial-tool": {
    "display": "flex",
    "align-items": "center",
    "gap": "8px",
  } },
  /*
   * On a phone the copy goes under its word.
   *
   * There is no second column to put it in — the words already take the
   * measure — so the lit stop opens downward instead, and the rails go, since
   * the gutter they would stand in is the gutter the type needs.
   */
  { "@media (max-width: 47.99rem)": {
    ".mk-dial::before, .mk-dial::after": {
      "display": "none",
    },
    /*
     * …and the gutter they stood in goes with them.
     *
     * `padding-inline` is `clamp(2.75rem, 4vw, 4rem)` on both edges, and the
     * note above it says why: 38px for the lit tick at the start, 14px for a
     * rail at each edge. The rails are `display: none` here and the padding
     * was not, so every phone spent 88px of a 327px container on a gutter
     * holding one 24px tick and, on the end edge, nothing at all. Measured on
     * /: the stop copy wrapped at 224px with 312px available.
     *
     * 40px at the start is the tick plus its 14px clearance, rounded up by
     * two. The end edge needs none.
     */
    ".mk-dial": {
      "padding-inline": "2.5rem 0",
    },
    ".mk-dial > div": {
      "display": "block",
      "min-block-size": "0",
      "padding-block": "0.5rem",
    },
    ".mk-dial dd": {
      "position": "static",
      "display": "none",
      "inline-size": "auto",
      "translate": "none",
      "margin-block-start": "0.875rem",
      "opacity": "1",
    },
    ".mk-dial [data-on] dd": {
      "display": "flex",
    },
  } },
  { "@media (prefers-reduced-motion: reduce)": {
    ".mk-dial-term, .mk-dial > div::before, .mk-dial dd": {
      "transition": "none",
    },
  } },
  /*
   * The white pill inside `.mk-deep`.
   *
   * Blue is the panel's ground, so a blue ring around a white pill is a ring
   * drawn in the background colour — the same mistake the focus ring made there
   * before today. The pill also carries no interior light: it is already the
   * brightest object in the composition, and §8 allows the composition one
   * light source.
   *
   * The ramp is not white, though it was at first, and the difference is the
   * whole thing. White bloom around a white pill on blue reads as fog: there is
   * no hue between the glow and the thing glowing, so the pill's own edge
   * dissolves into it and the pair looks out of focus rather than lit. The two
   * soft layers go to #99D6FF — the falloff end of the blue ramp, so the light
   * is still the page's one accent — and only the 1px filament stays white,
   * which is what gives the edge back.
   */
  { ".mk-spark-deep .mk-spark-edge": {
    "background-image": "linear-gradient(transparent, transparent),\n    linear-gradient(\n      103.7deg,\n      rgba(153, 214, 255, 0.1) 38.66%,\n      rgba(153, 214, 255, 0.2) 68.55%,\n      rgba(230, 244, 255, 0.75) 85.01%,\n      #ffffff 92.12%\n    )",
  } },
  { ".mk-spark-deep .mk-spark-edge::before": {
    "background-image": "linear-gradient(transparent, transparent),\n    linear-gradient(91.88deg, rgba(153, 214, 255, 0.12) 46.45%, rgba(153, 214, 255, 0.5) 98.59%)",
  } },
  { ".mk-spark-deep .mk-spark-edge::after": {
    "background-image": "linear-gradient(transparent, transparent),\n    linear-gradient(\n      91.96deg,\n      rgba(153, 214, 255, 0) 6.11%,\n      rgba(153, 214, 255, 0.18) 53.57%,\n      rgba(230, 244, 255, 0.65) 93.6%\n    )",
  } },
  /*
   * Nothing moves for a reader who asked for stillness.
   *
   * `Spark.tsx` already declines to attach a listener under this query, so this
   * is not belt and braces: it is the resting state staying exactly where the
   * markup put it, and the transition that the opacity variables would otherwise
   * inherit from nowhere never existing in the first place. Left explicit so the
   * next person to add a transition to `.mk-spark-edge` finds the note.
   */
  { "@media (prefers-reduced-motion: reduce)": {
    ".mk-spark-edge, .mk-spark-glint": {
      "transition": "none",
    },
  } },
  /*
   * The segmented switch.
   *
   * The landing design's one control for "the same thing, for two audiences" —
   * the homepage's pricing teaser and its Arabic/English hub both wear it. This
   * is the version the data-driven pages use; the two on the homepage keep their
   * inline copy because those sections are a literal trace of the design file and
   * exempt from the token rules for that reason.
   *
   * A track with a sliding knob behind the labels, so the labels themselves never
   * move and only `transform` animates. The knob is sized and placed by the
   * component, which is the only part that knows how many options there are.
   */
  { ".mk-switch": {
    "position": "relative",
    "display": "inline-grid",
    "padding": "4px",
    "border-radius": "var(--radius-pill)",
    "background": "var(--track)",
  } },
  { ".mk-switch-knob": {
    "position": "absolute",
    "top": "4px",
    "bottom": "4px",
    "inset-inline-start": "4px",
    "border-radius": "var(--radius-pill)",
    "background": "var(--surface-1)",
    "box-shadow": "0 1px 2px rgba(255, 255, 255, 0.128),\n    0 6px 14px -6px rgba(0, 0, 0, 0.6)",
    "transition": "transform 420ms cubic-bezier(0.32, 0.72, 0, 1)",
  } },
  { "@media (prefers-reduced-motion: reduce)": {
    ".mk-switch-knob": {
      "transition": "none",
    },
  } },
  { ".mk-switch-item": {
    "position": "relative",
    "min-block-size": "2.75rem",
    "padding-inline": "1.25rem",
    "border": "0",
    "border-radius": "var(--radius-pill)",
    "background": "transparent",
    "cursor": "pointer",
    "font-size": "var(--fs-body)",
    "font-weight": "500",
    "color": "var(--text-faint)",
    "white-space": "nowrap",
    "transition": "color var(--mk-dur-base) var(--mk-ease)",
  } },
  { ".mk-switch-item[aria-checked=\"true\"], .mk-switch-item[aria-selected=\"true\"]": {
    "color": "var(--text)",
  } },
  { "@media (hover: hover)": {
    ".mk-switch-item:hover": {
      "color": "var(--text)",
    },
  } },
  /*
   * Narrow: the labels are the constraint, not the track.
   *
   * «للاستوديوهات والمستقلين» is 150px at 15px, and two of those plus their
   * padding want 427px — so below about 470px the grid compresses its tracks and
   * the longer label runs past its own button. The track fills the measure
   * instead, the padding tightens, the label drops to the UI size, and wrapping
   * is allowed as the last resort: the knob is anchored top and bottom, so a
   * two-line label grows the control rather than breaking it.
   */
  { "@media (max-width: 29.5rem)": {
    ".mk-switch": {
      "inline-size": "100%",
    },
    ".mk-switch-item": {
      "padding-inline": "0.625rem",
      "font-size": "var(--fs-ui)",
      "white-space": "normal",
    },
  } },
];

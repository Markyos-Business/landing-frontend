export const pricingStyles = [
  /*
   * The plan card, restyled 19 Nov 2026.
   *
   * The owner asked for the pricing to take the look of Originkit's
   * "Pricing 04" while keeping the real plans, the Arabic copy and the SAR
   * prices. So this is a translation, not a port: the reference section was
   * read for what makes it look the way it does, and each value mapped onto a
   * token that already says the same thing on this page.
   *
   *   #060708 page               -> var(--canvas)           both near-black
   *   #0b0d0f card               -> var(--surface-1)        a hair lighter, as there
   *   rgba(234,242,255,.07) edge -> var(--hairline-strong)  .075, the same line
   *   #5cc8ff cyan               -> var(--accent-edge)      the brief's one accent
   *
   * Three things in the reference could not come across, and each is a rule
   * rather than a preference:
   *
   * - **JetBrains Mono** carries its numerals. §2 loads Inter and Thmanya and
   *   nothing else, and a third family for three rows of figures is not a
   *   trade this page makes — worse, a Latin mono face has no Arabic and the
   *   value column is bilingual. `font-variant-numeric: tabular-nums` gets
   *   what the mono was actually for: digits on a common width, so the values
   *   line up down the column.
   * - **11px and 12.5px labels.** The floor is 12px (§1.6), so both are 12.
   * - **Uppercase with 1px of tracking** on the badge. §11: Arabic has no
   *   case, so the transform and the tracking come off in RTL.
   */

  /* -- The card ------------------------------------------------------------
   *
   * Registered after `.mk-card`, which these refine: both are single-class
   * selectors, so the tie is broken by order and the later rule wins. That is
   * the whole reason this module sits where it does in index.js.
   */
  { ".mk-plan": {
    "position": "relative",
    "display": "flex",
    "flex-direction": "column",
    "border-radius": "22px",
    "background": "var(--surface-1)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "transition":
      "box-shadow var(--mk-dur-base) var(--mk-ease), background-color var(--mk-dur-base) var(--mk-ease), translate var(--mk-dur-base) var(--mk-ease), filter var(--mk-dur-base) var(--mk-ease)",
  } },
  { "@media (hover: hover) and (pointer: fine)": [
    { ".mk-plan:hover": {
      "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 32%, var(--hairline-strong))",
    } },
    { ".mk-plan-lit:hover": {
      "box-shadow":
        "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 52%, transparent)," +
        "0 0 0 5px color-mix(in oklab, var(--accent-edge) 11%, transparent)," +
        "0 36px 84px -24px color-mix(in oklab, var(--accent-edge) 52%, transparent)",
    } },
  ] },

  /* -- The recommended card, lit -------------------------------------------
   *
   * The reference pools light behind this card with a masked radial in a
   * wrapper element (`.pro-wrap > .aura`). That wrapper cannot come across:
   * the cards here are the grid items themselves, so wrapping one would take
   * it out of the grid and collapse the row.
   *
   * A negative-z pseudo-element is the usual answer and it is wrong here. An
   * element that establishes a stacking context paints its own background
   * before its negative-z children, so the aura would be painted over by the
   * very card it is meant to sit behind.
   *
   * An outer box-shadow has neither problem: it paints outside the border box
   * without a wrapper, without a stacking context and without a direction, so
   * it is identical in both editions. It is also what `.mk-neon` already does
   * on this page, and the note there says why — "outer rather than inset, so
   * it reads as light around the card rather than as a border drawn inside
   * it". Three stops: the lit edge, a tight halo, and the wide soft pool that
   * is the thing the reference is actually doing.
   *
   * The gradient is the reference's top sheen, as a second background layer
   * rather than a pseudo-element, so nothing is painted over the card's own
   * content and there is no stacking order to get wrong.
   */
  { ".mk-plan-lit": {
    "background":
      "linear-gradient(to bottom," +
      " color-mix(in oklab, var(--accent-edge) 9%, transparent)," +
      " transparent 44%), var(--surface-1)",
    "box-shadow":
      "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 38%, transparent)," +
      "0 0 0 5px color-mix(in oklab, var(--accent-edge) 8%, transparent)," +
      "0 34px 80px -26px color-mix(in oklab, var(--accent-edge) 45%, transparent)",
  } },

  /* -- The badge on the recommended card ----------------------------------
   *
   * A solid pale pill with the canvas as ink, which is the reference's badge
   * (`#060708` on `#5cc8ff`) rather than §7's ghost tag. The fill is the
   * palette's pale blue, and it is the fill because it is the only value here
   * that is both the reference's pale pill *and* legible at this size.
   * Measured on the page, as ratios against the fill:
   *
   *   canvas ink on --accent-edge   4.59   the obvious choice, and too low
   *   white on --accent-edge        4.33   lower still
   *   white on --accent             7.20   clears, but it is a dark pill
   *   canvas ink on --mk-blue-ink   9.17   clears, and it is a pale pill
   *
   * The floor for type this small is 7:1 (§4's note on `--text-muted`), so the
   * first two are out whatever they look like. `--mk-blue-ink` is named for
   * ink because nothing had needed this blue as a fill before; this is that
   * use, and it beats the ghost tag it replaces on contrast as well as on
   * resemblance.
   */
  { ".mk-plan-tag": {
    "display": "inline-flex",
    "align-items": "center",
    "flex": "none",
    "border-radius": "var(--radius-pill)",
    "padding-block": "0.25rem",
    "padding-inline": "0.5625rem",
    "background": "var(--mk-blue-ink)",
    "color": "var(--canvas)",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "line-height": "1",
    "letter-spacing": "0.08em",
    "text-transform": "uppercase",
    "white-space": "nowrap",
  } },
  /* §11: Arabic has no case, and it is never tracked. */
  { "[dir=\"rtl\"] .mk-plan-tag": {
    "letter-spacing": "0",
    "text-transform": "none",
  } },

  /* -- The amount ----------------------------------------------------------
   *
   * The reference gives the price a 64px band and sets it at 56px. The sizes
   * stay on the container query PlansBlock already carries, because that query
   * is load-bearing: it is the fix for a measured bug where the price wrapped
   * between the number and its currency at four plans and hung out of the card
   * at five. The steps are raised, not replaced.
   */
  { ".mk-plan-amount": {
    "font-weight": "600",
    "line-height": "1",
    "letter-spacing": "-0.04em",
    "white-space": "nowrap",
    "font-variant-numeric": "tabular-nums",
  } },
  { "[dir=\"rtl\"] .mk-plan-amount": {
    "letter-spacing": "0",
  } },

  /* -- The limits ----------------------------------------------------------
   *
   * Ruled above and below rather than above only, which is what gives the
   * reference its ledger. `tabular-nums` stands in for the mono face.
   */
  { ".mk-plan-limits": {
    "display": "grid",
    "gap": "0.625rem",
    "margin-block": "0",
    "padding-block": "1rem",
    "border-block": "1px solid var(--hairline-strong)",
  } },
  { ".mk-plan-limit": {
    "display": "flex",
    "justify-content": "space-between",
    "gap": "0.75rem",
    "font-size": "var(--fs-ui)",
  } },
  { ".mk-plan-limit dt": {
    "color": "var(--text-muted)",
    "line-height": "1.5",
  } },
  { ".mk-plan-limit dd": {
    "margin": "0",
    "font-weight": "500",
    "font-variant-numeric": "tabular-nums",
    "text-align": "end",
  } },

  /* -- The strip under the row ---------------------------------------------
   *
   * The reference closes with a bar of small print and one way out. Same card
   * surface and same hairline, so the row and the bar read as one object.
   */
  { ".mk-plan-strip": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "justify-content": "space-between",
    "gap": "0.75rem 1.5rem",
    "border-radius": "18px",
    "padding-block": "1.25rem",
    "padding-inline": "1.5rem",
    "background": "var(--surface-1)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
  } },
  { ".mk-plan-strip-items": {
    "display": "flex",
    "flex-wrap": "wrap",
    "gap": "0.5rem 1.375rem",
    "margin": "0",
    "padding": "0",
    "list-style": "none",
    "font-size": "var(--fs-eyebrow)",
    "color": "var(--text-muted)",
    "font-variant-numeric": "tabular-nums",
  } },
  { ".mk-plan-strip-items b": {
    "color": "var(--text)",
    "font-weight": "500",
  } },

  /* ── The launch offer ───────────────────────────────────────────────────
   *
   * One card, on the same surface and the same hairline as every other card
   * here. It is deliberately not lit, not blue-filled and not edged in the
   * accent: `.mk-plan-lit` is the one object a pricing section may mark that
   * way, and the offer is not a plan -- it is a condition on all three. The
   * only accent on it is the discounted figure, which is the one thing in
   * the block a reader is looking for.
   */
  /*
   * The card fills its container.
   *
   * It was capped at 48rem, which is the cap `.mk-callout` carries and the
   * reasoning was borrowed with it: a body of prose past about 62ch stops
   * being readable, so a card running the full 1100px spends its last 40%
   * on nothing. That is true of a paragraph and false of this. The block is
   * a three-column ledger with a clock over it, and a ledger does not have
   * a measure -- capped, it sat 338px short of the plans grid directly
   * below it, against one edge, and read as a card that had failed to
   * load.
   *
   * The one thing inside it that *is* prose keeps its own cap: the lead
   * carries `.mk-measure`, so widening the card did not widen the sentence.
   */
  /* The server-rendered sentence, and what a reader keeps with no
     JavaScript. Sized as a lead rather than as small print: before the
     timer mounts, this is the deadline. */
  { ".mk-offer-window": {
    "margin": "0",
    "font-size": "var(--fs-ui)",
    "color": "var(--text-muted)",
  } },

  { ".mk-offer-clock": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "gap": "0.75rem 1rem",
  } },
  { ".mk-offer-clock-label": {
    "font-size": "var(--fs-ui)",
    "color": "var(--text-muted)",
  } },
  { ".mk-offer-cells": {
    "display": "flex",
    "gap": "0.5rem",
  } },
  /*
   * A cell is a figure over its unit.
   *
   * `min-inline-size` and not a fixed width: the Arabic units are «دقيقة»
   * and «ثانية», which set wider than "mins" and "secs", and a cell sized
   * for the Latin labels would clip them. The floor keeps the four cells
   * even while the widest label decides the rest.
   *
   * `tabular-nums` is the whole reason this does not jitter: without it the
   * digits are proportional, every cell changes width as its number changes,
   * and the row shuffles sideways once a second.
   */
  { ".mk-offer-cell": {
    "display": "flex",
    "flex-direction": "column",
    "align-items": "center",
    "gap": "0.125rem",
    "min-inline-size": "3.25rem",
    "padding-block": "0.5rem",
    "padding-inline": "0.5rem",
    "border-radius": "var(--radius-widget)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline)",
  } },
  { ".mk-offer-cell b": {
    "font-size": "1.375rem",
    "font-weight": "600",
    "line-height": "1.1",
    "color": "var(--text)",
    "font-variant-numeric": "tabular-nums",
  } },
  { ".mk-offer-cell small": {
    "font-size": "var(--fs-eyebrow)",
    "color": "var(--text-muted)",
  } },
  /* The homepage strip's clock: the same cells, one step down, so the line
     stays a line rather than becoming a second heading. */
  { ".mk-offer-clock-sm .mk-offer-cell": {
    "min-inline-size": "2.75rem",
    "padding-block": "0.375rem",
  } },
  { ".mk-offer-clock-sm .mk-offer-cell b": {
    "font-size": "1rem",
  } },

  /*
   * Three rows: who, what it was, what it is until the offer ends.
   *
   * A `<dl>` laid out on a grid, not a table, because each row is one term
   * and its two values. The columns are `max-content` at both ends so the
   * two figures sit against the end edge in either direction and the name
   * takes the slack -- which is also what makes it mirror with no rule of
   * its own.
   */
  /*
   * One set of columns for every row, via `subgrid`.
   *
   * Each row declared its own `minmax(0, 1fr) max-content max-content`,
   * which makes three independent grids that happen to be stacked. A
   * `max-content` track then sizes to the widest thing in *that row*, so the
   * heading row sized to "Monthly plan" and the body rows to "$19" -- and
   * the heading sat 100px away from the column it names. Measured in both
   * editions; the third column only looked right because its header is
   * wider than its figures and everything in it is flush to the end edge.
   *
   * The tracks belong to the list, and the rows inherit them. That is what
   * `subgrid` is for, and it keeps the row a box, which the hairline below
   * needs -- `display: contents` would have dissolved the element the rule
   * is painted on.
   */
  /*
   * Fractions, not `max-content`, now that the card is the full container.
   *
   * `max-content` sizes a column to its widest cell, which at 762px put the
   * two figures hard against the end edge with the name taking every pixel
   * of slack. At 1100 that slack becomes most of the row: a name, 700px of
   * nothing, then `$228 $114` in the corner, which no longer reads as a
   * table at all.
   *
   * The floor stays in `minmax` so the columns cannot collapse under the
   * Arabic headers -- «سنتك الأولى» sets wider than "$114" -- and the ratio puts
   * the name on a little under half the row with the two figures sharing
   * the rest, which is what the three headers sit over in both editions.
   */
  { ".mk-offer-rows": {
    "margin": "0",
    "display": "grid",
    "grid-template-columns": "minmax(0, 1.6fr) minmax(6rem, 1fr) minmax(6rem, 1fr)",
    "gap": "0",
  } },
  { ".mk-offer-row": {
    "display": "grid",
    "grid-column": "1 / -1",
    "grid-template-columns": "subgrid",
    "align-items": "baseline",
    "gap": "0.75rem 1.25rem",
    "padding-block": "0.75rem",
    "box-shadow": "inset 0 -1px 0 var(--hairline)",
  } },
  { ".mk-offer-row:last-child": {
    "box-shadow": "none",
  } },
  { ".mk-offer-row dt": {
    "font-size": "var(--fs-ui)",
    "color": "var(--text)",
  } },
  { ".mk-offer-row dd": {
    "margin": "0",
    "font-size": "var(--fs-ui)",
    "font-variant-numeric": "tabular-nums",
  } },
  { ".mk-offer-row-head": {
    "font-size": "var(--fs-eyebrow)",
    "color": "var(--text-muted)",
    "padding-block-end": "0.5rem",
  } },
  /*
   * `justify-self`, not `text-align`, for the two figure columns.
   *
   * Both were aligned with `text-align: end`, and `end` is resolved against
   * **the element's own** direction. Every cell in these columns carries
   * `.mk-bidi` -- `unicode-bidi: plaintext` -- which resolves direction from
   * the first strong character in the cell. A header reads «سنتك الأولى»
   * and resolves RTL, so its `end` is the left. A figure reads `$114`, whose
   * characters are all neutral or weak, so plaintext falls back to LTR and
   * its `end` is the right. The header and the figure it names were aligned
   * to opposite edges of the same column.
   *
   * It was invisible while the tracks were `max-content`, because a column
   * sized to its own widest cell leaves almost no room to disagree in. The
   * moment the card went full width and the tracks became fractions, each
   * header sat a couple of hundred pixels from its own numbers.
   *
   * `justify-self` is resolved against the **grid's** direction instead, so
   * every cell in the row lands on the same edge whatever its contents
   * resolve to, and the whole ledger still mirrors with the page. The same
   * trap, and the same instrument, as the table columns in
   * tailwind/components/page-blocks.js.
   */
  /* Centred in their tracks, not flush to the end edge: the owner's call,
     21 Nov 2026. Still `justify-self` and still one value for the header and
     its figures alike, so the column stays a column -- see the note above
     for why this cannot be `text-align`. */
  { ".mk-offer-row > :nth-child(2), .mk-offer-row > :nth-child(3)": {
    "justify-self": "center",
  } },
  { ".mk-offer-was": {
    "color": "var(--text-muted)",
  } },
  /* The one accented figure in the block. */
  { ".mk-offer-now": {
    "color": "var(--accent-on-soft)",
    "font-weight": "500",
  } },

  { ".mk-offer-terms": {
    "margin": "0",
    "padding": "0",
    "list-style": "none",
    "display": "grid",
    "gap": "0.5rem",
    "font-size": "var(--fs-eyebrow)",
    "line-height": "1.6",
    "color": "var(--text-muted)",
  } },

  /*
   * The homepage strip.
   *
   * One row that wraps to three on a phone, centred because the section
   * around it is. `justify-content: center` rather than a side, so it needs
   * no mirroring.
   */
  { ".mk-offer-strip": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "justify-content": "center",
    "gap": "0.75rem 1.125rem",
    "padding-block": "0.875rem",
    "padding-inline": "1.25rem",
    "border-radius": "var(--radius-widget)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "font-size": "var(--fs-ui)",
    "color": "var(--text)",
    "text-align": "center",
  } },

  /* -- "Pick it if" and "Move up when" -------------------------------------
   *
   * Copy deck v4.3 puts two sentences above the limits on every card. They
   * reuse `.mk-plan-limits` for the rule above and below, because they are the
   * same ledger, but a pair here does not fit on one line: "You work alone,
   * with one or two clients at a time" beside a 70px label in a card 200px
   * wide would be four words a line. So the label sits over its sentence
   * rather than beside it, and the two colours swap -- the label is the
   * secondary thing to read here, where in the limits below the label is what
   * the eye runs down.
   */
  { ".mk-plan-fit": {
    "display": "grid",
    "gap": "0.1875rem",
    "font-size": "var(--fs-ui)",
  } },
  { ".mk-plan-fit dt": {
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "color": "var(--text-faint)",
  } },
  { ".mk-plan-fit dd": {
    "margin": "0",
    "line-height": "1.5",
    "color": "var(--text-muted)",
  } },

  /* -- The chooser ---------------------------------------------------------
   *
   * One question above the cards, answered by a row of chips. Not the
   * segmented switch: that control is "which of these am I", exclusive and
   * permanent, with a knob that travels. This one starts with nothing picked
   * -- the recommended card is already lit -- and the answers are of different
   * lengths, which a track of equal columns handles badly and a wrapping row
   * handles well.
   *
   * The chips are the brief's buttons at the small size, in the ghost fill,
   * so they read as the same family as everything else on the page. The picked
   * one takes the accent edge, matching the card it just lit.
   */
  { ".mk-choice-row": {
    "display": "flex",
    "flex-wrap": "wrap",
    "justify-content": "center",
    "gap": "0.625rem",
  } },
  { ".mk-choice": {
    "display": "inline-flex",
    "align-items": "center",
    "min-block-size": "2.75rem",
    "padding-inline": "1rem",
    "border": "0",
    "border-radius": "var(--radius-btn)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "color": "var(--text-muted)",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "line-height": "1.3",
    "cursor": "pointer",
    "transition":
      "color var(--mk-dur-base) var(--mk-ease), box-shadow var(--mk-dur-base) var(--mk-ease)",
  } },
  { "@media (prefers-reduced-motion: reduce)": {
    ".mk-choice": {
      "transition": "none",
    },
  } },
  { ".mk-choice:hover": {
    "color": "var(--text)",
  } },
  { ".mk-choice[aria-checked=\"true\"]": {
    "color": "var(--text)",
    "box-shadow":
      "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 45%, transparent)," +
      "0 0 0 4px color-mix(in oklab, var(--accent-edge) 8%, transparent)",
  } },

  /* ── Pricing v5.2 Experience (v2 dark cobalt design system) ─────────── */
  { ".mk-p52-hero": {
    "position": "relative",
    "overflow": "clip",
    "padding-block": "clamp(2.5rem, 5vw, 4rem) clamp(3.5rem, 6vw, 5rem)",
  } },
  { ".mk-p52-band": {
    "padding-block": "clamp(3.25rem, 6vw, 4.75rem)",
    "border-block-start": "1px solid var(--hairline)",
  } },
  /*
   * The star stays beside its line: the strip wraps (it is a row of items),
   * but here a long Arabic offer line wrapped below its star on a phone and
   * left the star alone above it, on the wrong side (19 Dec 2026). The text
   * wraps inside its own span instead.
   */
  { ".mk-p52-offer-pill": {
    "flex-wrap": "nowrap",
    "border-radius": "var(--radius-pill)",
    "padding-block": "0.5rem",
    "padding-inline": "1rem",
    "background": "color-mix(in oklab, var(--accent-soft) 72%, var(--surface-1))",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 38%, transparent)",
  } },
  { ".mk-p52-offer-pill > span": { "min-inline-size": "0" } },
  { ".mk-p52-switch-3": {
    "min-inline-size": "min(100%, 22rem)",
  } },
  { ".mk-p52-switch-audience": {
    "inline-size": "min(100%, 30rem)",
  } },
  { ".mk-p52-switch-2": {
    "min-inline-size": "min(100%, 17.5rem)",
  } },
  /* Compact secondary billing switch (Monthly / Yearly) */
  { ".mk-bill-switch": {
    "position": "relative",
    "display": "inline-grid",
    "grid-template-columns": "repeat(2, minmax(0, 1fr))",
    "align-items": "center",
    "padding": "3px",
    "border-radius": "var(--radius-pill)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "min-inline-size": "11.5rem",
  } },
  { ".mk-bill-knob": {
    "position": "absolute",
    "inset-block": "3px",
    "inset-inline-start": "3px",
    "inline-size": "calc((100% - 6px) / 2)",
    "border-radius": "var(--radius-pill)",
    "background": "var(--surface-1)",
    "box-shadow": "0 1px 2px oklch(1 0 0 / 0.12), 0 4px 10px -4px oklch(0 0 0 / 0.65)",
    "transition": "transform 360ms cubic-bezier(0.32, 0.72, 0, 1)",
  } },
  { "@media (prefers-reduced-motion: reduce)": {
    ".mk-bill-knob": {
      "transition": "none",
    },
  } },
  { ".mk-bill-item": {
    "position": "relative",
    "z-index": "1",
    "display": "inline-flex",
    "align-items": "center",
    "justify-content": "center",
    "min-block-size": "2rem",
    "padding-inline": "0.875rem",
    "border": "0",
    "border-radius": "var(--radius-pill)",
    "background": "transparent",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "color": "var(--text-muted)",
    "white-space": "nowrap",
    "cursor": "pointer",
    "transition": "color var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-bill-item[aria-checked=\"true\"], .mk-bill-item:hover": {
    "color": "var(--text)",
  } },
  { ".mk-p52-save-pill": {
    "display": "inline-flex",
    "align-items": "center",
    "padding-block": "0.22rem",
    "padding-inline": "0.625rem",
    "border-radius": "var(--radius-pill)",
    "background": "var(--accent-soft)",
    "color": "var(--accent-on-soft)",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 28%, transparent)",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "line-height": "1.2",
    "transition": "box-shadow var(--mk-dur-fast) var(--mk-ease), background-color var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-p52-save-pill[data-active=\"true\"]": {
    "background": "color-mix(in oklab, var(--accent) 26%, var(--surface-2))",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 60%, transparent)",
  } },
  { ".mk-p52-scale-bar": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "justify-content": "space-between",
    "gap": "0.75rem 1.5rem",
    "padding-block": "0.95rem",
    "padding-inline": "1.375rem",
    "border-radius": "16px",
    "background": "var(--surface-1)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
  } },
  { ".mk-p52-fit-rule": {
    "padding-inline-start": "0.75rem",
    "border-inline-start": "2px solid var(--hairline-strong)",
  } },
  { ".mk-plan-lit .mk-p52-fit-rule": {
    "border-inline-start-color": "color-mix(in oklab, var(--accent-edge) 55%, var(--hairline-strong))",
  } },
  { ".mk-p52-launch-tag": {
    "display": "inline-flex",
    "align-items": "center",
    "padding-block": "0.25rem",
    "padding-inline": "0.625rem",
    "border-radius": "var(--radius-pill)",
    "background": "var(--accent-soft)",
    "color": "var(--accent-on-soft)",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "font-variant-numeric": "tabular-nums",
  } },
  { ".mk-p52-soon-chip": {
    "display": "inline-flex",
    "align-items": "center",
    "padding-block": "0.2rem",
    "padding-inline": "0.55rem",
    "border-radius": "var(--radius-pill)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "color": "var(--text-muted)",
    "white-space": "nowrap",
  } },
  { ".mk-p52-trust-strip": {
    "display": "flex",
    "flex-wrap": "wrap",
    "justify-content": "center",
    "gap": "0.625rem 1.75rem",
    "margin-inline": "0",
    "padding-block": "1rem",
    "padding-inline": "1rem",
    "list-style": "none",
    "border-block": "1px solid var(--hairline)",
    "font-size": "var(--fs-ui)",
    "color": "var(--text-muted)",
  } },
  { ".mk-p52-link": {
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "color": "var(--mk-blue-ink)",
    "text-decoration": "underline",
    "text-decoration-color": "transparent",
    "text-underline-offset": "0.22em",
    "transition": "text-decoration-color var(--mk-dur-fast) var(--mk-ease), color var(--mk-dur-fast) var(--mk-ease)",
  } },
  { "@media (hover: hover)": {
    ".mk-p52-link:hover": {
      "text-decoration-color": "currentColor",
    },
  } },
  { ".mk-p52-matcher": {
    "display": "grid",
    "border-block-start": "1px solid var(--hairline-strong)",
  } },
  { "@media (width >= 768px)": {
    ".mk-p52-matcher": {
      "grid-template-columns": "repeat(2, minmax(0, 1fr))",
      "column-gap": "2.5rem",
    },
  } },
  { ".mk-p52-match-row": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "baseline",
    "justify-content": "space-between",
    "gap": "0.375rem 1rem",
    "inline-size": "100%",
    "padding-block": "1rem",
    "padding-inline": "0.75rem",
    "border": "0",
    "border-block-end": "1px solid var(--hairline)",
    "border-radius": "var(--radius-widget)",
    "background": "transparent",
    "text-align": "start",
    "font-size": "var(--fs-ui)",
    "cursor": "pointer",
    "transition":
      "background-color var(--mk-dur-fast) var(--mk-ease), box-shadow var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-p52-match-row:hover, .mk-p52-match-row[data-active=\"true\"]": {
    "background": "color-mix(in oklab, var(--accent-soft) 52%, transparent)",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 28%, transparent)",
  } },
  { ".mk-p52-match-plan": {
    "font-weight": "500",
    "color": "var(--text)",
  } },
  { ".mk-p52-compare table": {
    "table-layout": "fixed",
  } },
  { ".mk-p52-compare-head th": {
    "position": "sticky",
    "inset-block-start": "var(--mk-header-h)",
    "z-index": "2",
    "padding-block": "0.875rem",
    "padding-inline": "0.5rem",
    "background": "var(--canvas)",
    "box-shadow": "inset 0 -1px 0 var(--hairline-strong)",
  } },
  { ".mk-p52-compare-head th:first-child": {
    "inline-size": "42%",
  } },
  /* On a phone (10 Dec 2026): three plan columns beside a 42% label column
     left 58px for a plan name, and «المجانية» was cut. The label column
     narrows and the names drop to the UI size, so every name fits whole. */
  { "@media (width < 40rem)": {
    ".mk-p52-compare-head th:first-child": {
      "inline-size": "32%",
    },
    ".mk-p52-compare-head th": {
      "padding-inline": "0.25rem",
      "font-size": "var(--fs-ui)",
    },
    /* Doubled class: the row's own padding is declared further down. */
    ".mk-p52-compare .mk-p52-compare-row td": {
      "padding-inline": "0.25rem",
    },
  } },
  { ".mk-p52-compare-head th[data-lit=\"true\"]": {
    "box-shadow": "inset 0 -2px 0 var(--accent)",
  } },
  /* A block-level flex row, not inline-flex (10 Dec 2026): an atomic inline
     box inside a plaintext <th> left the cell with no strong character, so
     the Arabic headings laid out from the left. Full width also makes the
     whole row the target. */
  { ".mk-p52-group-btn": {
    "display": "flex",
    "inline-size": "100%",
    "align-items": "center",
    "gap": "0.5rem",
    "padding-block": "0.375rem",
    "padding-inline": "0",
    "border": "0",
    "background": "transparent",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "color": "var(--text)",
    "cursor": "pointer",
    "transition": "color var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-p52-group-btn:hover": {
    "color": "var(--mk-blue-ink)",
  } },
  { ".mk-p52-compare-row th, .mk-p52-compare-row td": {
    "padding-block": "0.75rem",
    "padding-inline": "0.5rem",
    "border-block-end": "1px solid var(--hairline)",
    "font-size": "var(--fs-ui)",
    "overflow-wrap": "anywhere",
  } },
  { ".mk-p52-compare-row th": {
    "color": "var(--text-muted)",
  } },
  { ".mk-p52-table th, .mk-p52-table td": {
    "padding-block": "0.85rem",
    "padding-inline": "0.875rem",
    "border-block-end": "1px solid var(--hairline)",
    "font-size": "var(--fs-ui)",
    "text-align": "start",
    "vertical-align": "top",
  } },
  { ".mk-p52-table thead th": {
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "color": "var(--text-muted)",
    "text-align": "start",
  } },
  { ".mk-p52-table tbody tr:last-child > *": {
    "border-block-end": "0",
  } },
  { ".mk-p52-ruled-list": {
    "display": "grid",
    "margin": "0",
    "padding": "0",
    "list-style": "none",
    "border-block-start": "1px solid var(--hairline-strong)",
  } },
  { ".mk-p52-ruled-list > li": {
    "padding-block": "0.95rem",
    "border-block-end": "1px solid var(--hairline)",
    "font-size": "var(--fs-ui)",
    "line-height": "1.65",
  } },
  { ".mk-p52-index": {
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "font-variant-numeric": "tabular-nums",
    "color": "var(--mk-blue-ink)",
  } },
  /* One shape for every add-on (10 Dec 2026): a wrapping row put the price
     beside the name on short cards and under it on long ones, so four cards
     side by side had three layouts. Now the words are on top and the price
     or the pack's terms sit at the foot of each card, on the start edge. */
  { ".mk-p52-addon": {
    "display": "flex",
    "flex-direction": "column",
    "align-items": "stretch",
    "gap": "1rem",
    "block-size": "100%",
    "padding": "1.375rem 1.5rem",
    "border-radius": "18px",
    "background": "var(--surface-1)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "transition":
      "box-shadow var(--mk-dur-base) var(--mk-ease), translate var(--mk-dur-base) var(--mk-ease), filter var(--mk-dur-base) var(--mk-ease)",
  } },
  { "@media (hover: hover) and (pointer: fine)": {
    ".mk-p52-addon:hover": {
      "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 32%, var(--hairline-strong))",
    },
  } },
  { ".mk-p52-addon-price": {
    "margin-block-start": "auto",
    "text-align": "start",
  } },
  { ".mk-p52-billing-grid": {
    "display": "grid",
    "gap": "1.5rem 2.25rem",
    "margin": "0",
    "padding-block-start": "1.5rem",
    "border-block-start": "1px solid var(--hairline-strong)",
  } },
  { "@media (width >= 768px)": {
    ".mk-p52-billing-grid": {
      "grid-template-columns": "repeat(3, minmax(0, 1fr))",
    },
  } },
  { ".mk-p52-billing-item dd": {
    "margin-inline": "0",
    "line-height": "1.65",
  } },
  { ".mk-p52-deep-btn": {
    "background": "var(--text)",
    "color": "var(--canvas)",
  } },
  { ".mk-p52-deep-btn:hover": {
    "filter": "brightness(0.94)",
  } },
  { ".mk-target": {
    "scroll-margin-block-start": "calc(var(--mk-header-h) + 1.5rem)",
  } },

  /* ── Nabeeh interactive dialogue card & ledger (Site Copy v5.1 §2.5) ─ */
  { ".mk-nabeeh-card": {
    "position": "relative",
    "overflow": "hidden",
    "display": "grid",
    "gap": "1rem",
    "margin": "0",
    "padding-block": "1.375rem 0",
    "padding-inline": "1.5rem",
    "border-radius": "24px",
    "background":
      "linear-gradient(to bottom," +
      " color-mix(in oklab, var(--accent-edge) 9%, transparent)," +
      " transparent 52%), var(--surface-1)",
    "box-shadow":
      "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 28%, var(--hairline-strong))," +
      "0 28px 64px -26px oklch(0.485 0.291 264.1 / 0.28)",
  } },
  { ".mk-nabeeh-card-head": {
    "display": "flex",
    "flex-wrap": "wrap",
    "align-items": "center",
    "justify-content": "space-between",
    "gap": "0.5rem 1rem",
    "padding-block-end": "0.875rem",
    "border-block-end": "1px solid var(--hairline)",
  } },
  { ".mk-nabeeh-pill": {
    "display": "inline-flex",
    "align-items": "center",
    "padding-block": "0.2rem",
    "padding-inline": "0.625rem",
    "border-radius": "var(--radius-pill)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline)",
    "font-size": "var(--fs-eyebrow)",
    "color": "var(--text-muted)",
  } },
  { ".mk-nabeeh-tab": {
    "display": "inline-flex",
    "align-items": "center",
    "gap": "0.45rem",
    "min-block-size": "2.375rem",
    "padding-inline": "0.875rem",
    "border": "0",
    "border-radius": "var(--radius-pill)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "color": "var(--text-muted)",
    "cursor": "pointer",
    "transition": "color var(--mk-dur-fast) var(--mk-ease), background-color var(--mk-dur-fast) var(--mk-ease), box-shadow var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-nabeeh-tab:hover": {
    "color": "var(--text)",
    "background": "color-mix(in oklab, var(--accent-soft) 40%, var(--surface-2))",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 34%, var(--hairline-strong))",
  } },
  { ".mk-nabeeh-tab[aria-selected=\"true\"]": {
    "background": "var(--accent-soft)",
    "color": "var(--text)",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 50%, transparent)",
  } },
  { ".mk-nabeeh-tab-num": {
    "font-size": "var(--fs-eyebrow)",
    "font-variant-numeric": "tabular-nums",
    "color": "var(--mk-blue-ink)",
  } },
  { ".mk-nabeeh-quote": {
    "margin": "0",
    "font-size": "clamp(1.0625rem, 1.4vw, 1.2rem)",
    "line-height": "1.75",
    "color": "var(--text)",
  } },
  { ".mk-nabeeh-dome-stage": {
    "display": "flex",
    "justify-content": "center",
    "align-items": "flex-end",
    "block-size": "3.75rem",
    "overflow": "hidden",
    "margin-block-start": "0.25rem",
  } },
  { ".mk-nabeeh-dome-rise": {
    "display": "inline-flex",
    "transform": "translateY(0.5rem)",
  } },
  { ".mk-nabeeh-ledger": {
    "display": "grid",
    "gap": "1.5rem 2.25rem",
    "padding-block-start": "1.5rem",
    "border-block-start": "1px solid var(--hairline-strong)",
  } },
  { "@media (width >= 768px)": {
    ".mk-nabeeh-ledger": {
      "grid-template-columns": "repeat(3, minmax(0, 1fr))",
    },
  } },

  /* ── Animated Nabeeh Character & Interactive Hub Stage ──────────────── */
  { "@keyframes mk-nabeeh-blink": {
    "0%, 92%, 100%": { "transform": "scaleY(1)" },
    "95%, 97%": { "transform": "scaleY(0.08)" },
  } },
  { "@keyframes mk-nabeeh-float": {
    "0%, 100%": { "transform": "translate3d(0, 0, 0)" },
    "50%": { "transform": "translate3d(0, -5px, 0)" },
  } },
  { "@keyframes mk-nabeeh-orbit": {
    "0%": { "transform": "rotate(0deg)" },
    "100%": { "transform": "rotate(360deg)" },
  } },
  { "@keyframes mk-nabeeh-pulse": {
    "0%, 100%": { "opacity": "0.55", "transform": "scale(0.98)" },
    "50%": { "opacity": "1", "transform": "scale(1.04)" },
  } },
  { "@keyframes mk-nabeeh-dot": {
    "0%, 80%, 100%": { "opacity": "0.3", "transform": "translateY(0)" },
    "40%": { "opacity": "1", "transform": "translateY(-3px)" },
  } },
  { ".mk-nabeeh-tile": {
    "position": "relative",
    "display": "inline-flex",
    "align-items": "flex-end",
    "justify-content": "center",
    "overflow": "hidden",
    "flex-shrink": "0",
    "background": "linear-gradient(180deg, var(--accent-edge) 0%, var(--accent) 100%)",
    "box-shadow":
      "inset 0 1px 0 oklch(1 0 0 / 0.28)," +
      "0 18px 48px -14px oklch(0.485 0.291 264.1 / 0.65)",
  } },
  { ".mk-nabeeh-eyes": {
    "animation": "mk-nabeeh-blink 4.4s ease-in-out infinite",
  } },
  { ".mk-nabeeh-float": {
    "animation": "mk-nabeeh-float 5.2s ease-in-out infinite",
  } },
  { ".mk-nabeeh-halo-arc": {
    "animation": "mk-nabeeh-pulse 2.6s ease-in-out infinite",
    "transform-origin": "60px 52px",
  } },
  { ".mk-nabeeh-dot-1": { "animation": "mk-nabeeh-dot 1.4s ease-in-out infinite" } },
  { ".mk-nabeeh-dot-2": { "animation": "mk-nabeeh-dot 1.4s ease-in-out 0.2s infinite" } },
  { ".mk-nabeeh-dot-3": { "animation": "mk-nabeeh-dot 1.4s ease-in-out 0.4s infinite" } },
  { ".mk-nabeeh-stage": {
    "position": "relative",
    "overflow": "hidden",
    "display": "grid",
    "gap": "1.25rem",
    "padding": "1.375rem 1.5rem 1.5rem",
    "border-radius": "var(--radius-frame)",
    "background":
      "linear-gradient(to bottom," +
      " color-mix(in oklab, var(--accent-edge) 10%, transparent)," +
      " transparent 58%), var(--surface-1)",
    "box-shadow":
      "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 30%, var(--hairline-strong))," +
      "0 32px 72px -28px oklch(0.485 0.291 264.1 / 0.35)",
  } },
  { ".mk-nabeeh-arena": {
    "position": "relative",
    "display": "grid",
    "place-items": "center",
    "min-block-size": "15.5rem",
    "padding-block": "1.25rem",
  } },
  { ".mk-nabeeh-arena-glow": {
    "position": "absolute",
    "inline-size": "15rem",
    "block-size": "15rem",
    "border-radius": "50%",
    "background": "radial-gradient(50% 50% at 50% 50%, oklch(0.485 0.291 264.1 / 0.32), transparent 72%)",
    "pointer-events": "none",
    "animation": "mk-nabeeh-pulse 4.8s ease-in-out infinite",
  } },
  { ".mk-nabeeh-orbit-ring": {
    "position": "absolute",
    "border-radius": "50%",
    "border": "1px dashed color-mix(in oklab, var(--accent-edge) 24%, var(--hairline-strong))",
    "pointer-events": "none",
  } },
  { ".mk-nabeeh-orbit-outer": {
    "inline-size": "15rem",
    "block-size": "15rem",
    "animation": "mk-nabeeh-orbit 42s linear infinite",
  } },
  { ".mk-nabeeh-orbit-inner": {
    "inline-size": "11.5rem",
    "block-size": "11.5rem",
    "border-style": "solid",
    "border-color": "color-mix(in oklab, var(--accent-edge) 18%, transparent)",
  } },
  { ".mk-nabeeh-stage-foot": {
    "padding-block-start": "1rem",
    "border-block-start": "1px solid var(--hairline)",
  } },
  { ".mk-nabeeh-hub": {
    "display": "grid",
    "gap": "1.25rem",
    "padding": "clamp(1.25rem, 3vw, 2rem)",
    "border-radius": "var(--radius-frame)",
    "background": "var(--surface-1)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
  } },
  { "@media (width >= 900px)": {
    ".mk-nabeeh-hub": {
      "grid-template-columns": "minmax(0, 1fr) minmax(11rem, 0.72fr) minmax(0, 1fr)",
      "align-items": "center",
      "gap": "1.5rem",
    },
  } },
  { ".mk-nabeeh-hub-col": {
    "display": "grid",
    "gap": "0.5rem",
    "margin": "0",
    "padding": "0",
    "list-style": "none",
  } },
  { ".mk-nabeeh-hub-core": {
    "position": "relative",
    "display": "flex",
    "flex-direction": "column",
    "align-items": "center",
    "justify-content": "center",
    "padding-block": "1rem",
  } },
  { ".mk-nabeeh-hub-halo": {
    "position": "absolute",
    "inline-size": "11rem",
    "block-size": "11rem",
    "border-radius": "50%",
    "background": "radial-gradient(50% 50% at 50% 50%, oklch(0.485 0.291 264.1 / 0.28), transparent 72%)",
    "pointer-events": "none",
  } },
  { ".mk-nabeeh-node": {
    "display": "flex",
    "align-items": "center",
    "gap": "0.625rem",
    "inline-size": "100%",
    "min-block-size": "2.75rem",
    "padding-block": "0.55rem",
    "padding-inline": "0.875rem",
    "border": "0",
    "border-radius": "var(--radius-widget)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline)",
    "font-size": "var(--fs-ui)",
    "font-weight": "500",
    "color": "var(--text-muted)",
    "text-align": "start",
    "cursor": "pointer",
    "transition":
      "color var(--mk-dur-fast) var(--mk-ease), background-color var(--mk-dur-fast) var(--mk-ease), box-shadow var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-nabeeh-node:hover, .mk-nabeeh-node[aria-pressed=\"true\"]": {
    "background": "color-mix(in oklab, var(--accent-soft) 72%, var(--surface-2))",
    "color": "var(--text)",
    "box-shadow":
      "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 52%, transparent)," +
      "0 8px 24px -12px oklch(0.485 0.291 264.1 / 0.45)",
  } },
  { ".mk-nabeeh-node-dot": {
    "inline-size": "0.45rem",
    "block-size": "0.45rem",
    "flex-shrink": "0",
    "border-radius": "var(--radius-pill)",
    "background": "var(--hairline-strong)",
    "transition": "background-color var(--mk-dur-fast) var(--mk-ease), box-shadow var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-nabeeh-node[aria-pressed=\"true\"] .mk-nabeeh-node-dot": {
    "background": "var(--accent-edge)",
    "box-shadow": "0 0 10px var(--accent-edge)",
  } },
  { ".mk-nabeeh-hub-detail": {
    "margin-block-start": "1rem",
    "padding": "1.25rem 1.5rem",
    "border-radius": "var(--radius-card)",
    "background": "var(--surface-1)",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 28%, var(--hairline-strong))",
  } },
  /* ── Nabeeh hero: centred intro + a chat that keeps turning over ─────── */
  { ".mk-nabeeh-chat-wrap": {
    "position": "relative",
    "max-inline-size": "40rem",
    "margin-inline": "auto",
    "margin-block-start": "clamp(2.25rem, 5vw, 3.5rem)",
  } },
  { ".mk-nabeeh-chat-wrap::before": {
    "content": "\"\"",
    "position": "absolute",
    "inset-block": "-18% -30%",
    "inset-inline": "-45%",
    "background": "radial-gradient(closest-side, oklch(0.485 0.291 264.1 / 0.42), transparent 78%)",
    "pointer-events": "none",
  } },
  { ".mk-nabeeh-chat": {
    "position": "relative",
    "z-index": "1",
    "display": "grid",
    "margin": "0",
    "overflow": "hidden",
    "border-radius": "20px",
    "background": "var(--surface-1)",
    "box-shadow":
      "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 24%, var(--hairline-strong))," +
      "0 40px 90px -30px oklch(0.485 0.291 264.1 / 0.45)",
  } },
  { ".mk-nabeeh-chat-head": {
    "display": "flex",
    "align-items": "center",
    "justify-content": "space-between",
    "gap": "0.5rem 1rem",
    "padding-block": "0.875rem",
    "padding-inline": "1.25rem",
    "border-block-end": "1px solid var(--hairline)",
    "font-size": "var(--fs-ui)",
  } },
  { ".mk-nabeeh-chat-project, .mk-nabeeh-chat-badge": {
    "font-size": "var(--fs-eyebrow)",
    "color": "var(--text-muted)",
  } },
  { ".mk-nabeeh-chat-project": {
    "flex": "1 1 auto",
    "text-align": "center",
  } },
  { ".mk-nabeeh-thread": {
    "display": "grid",
    "padding": "1.25rem",
  } },
  { ".mk-nabeeh-turn": {
    "grid-area": "1 / 1",
    "display": "grid",
    "align-content": "start",
    "gap": "0.75rem",
    "visibility": "hidden",
  } },
  { ".mk-nabeeh-turn[data-active=\"true\"]": {
    "visibility": "visible",
  } },
  { ".mk-nabeeh-bubble": {
    "margin": "0",
    "padding-block": "0.75rem",
    "padding-inline": "1rem",
    "border-radius": "14px",
    "font-size": "var(--fs-body)",
    "line-height": "1.7",
    "color": "var(--text)",
  } },
  { ".mk-nabeeh-bubble-q": {
    "justify-self": "start",
    "max-inline-size": "88%",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
  } },
  { ".mk-nabeeh-turn[data-active=\"true\"] .mk-nabeeh-bubble-q": {
    "animation": "mk-nabeeh-rise 420ms var(--mk-ease) both",
  } },
  { ".mk-nabeeh-answer": {
    "position": "relative",
    "display": "grid",
    "gap": "0.5rem",
    "justify-self": "end",
    "justify-items": "end",
    "max-inline-size": "88%",
  } },
  { ".mk-nabeeh-bubble-a": {
    "background": "var(--accent)",
    "box-shadow": "0 10px 30px -14px oklch(0.485 0.291 264.1 / 0.7)",
    "transition": "opacity 220ms var(--mk-ease)",
  } },
  { ".mk-nabeeh-unshown": {
    "visibility": "hidden",
  } },
  { ".mk-nabeeh-typing": {
    "position": "absolute",
    "inset-block-start": "0",
    "inset-inline-end": "0",
    "display": "inline-flex",
    "align-items": "center",
    "gap": "5px",
    "padding-block": "1.05rem",
    "padding-inline": "1.1rem",
    "border-radius": "14px",
    "background": "var(--accent)",
    "opacity": "0",
    "pointer-events": "none",
    "transition": "opacity 160ms var(--mk-ease)",
  } },
  { ".mk-nabeeh-typing > span": {
    "inline-size": "6px",
    "block-size": "6px",
    "border-radius": "999px",
    "background": "var(--text)",
  } },
  { ".mk-nabeeh-turn[data-phase=\"question\"] .mk-nabeeh-bubble-a, .mk-nabeeh-turn[data-phase=\"thinking\"] .mk-nabeeh-bubble-a": {
    "opacity": "0",
  } },
  { ".mk-nabeeh-turn[data-phase=\"thinking\"] .mk-nabeeh-typing": {
    "opacity": "1",
  } },
  { ".mk-nabeeh-source": {
    "display": "inline-flex",
    "align-items": "center",
    "gap": "0.5rem",
    "margin": "0",
    "padding-block": "0.25rem",
    "padding-inline": "0.625rem",
    "border-radius": "var(--radius-pill)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline)",
    "font-size": "var(--fs-eyebrow)",
    "color": "var(--text-secondary)",
    "transition": "opacity 320ms var(--mk-ease)",
  } },
  { ".mk-nabeeh-turn[data-phase=\"question\"] .mk-nabeeh-source, .mk-nabeeh-turn[data-phase=\"thinking\"] .mk-nabeeh-source, .mk-nabeeh-turn[data-phase=\"answer\"] .mk-nabeeh-source": {
    "opacity": "0",
  } },
  { ".mk-nabeeh-picks": {
    "display": "flex",
    "flex-wrap": "wrap",
    "gap": "0.5rem",
    "padding-block": "0 1rem",
    "padding-inline": "1.25rem",
  } },
  { ".mk-nabeeh-pick": {
    "min-block-size": "2rem",
    "padding-inline": "0.75rem",
    "border": "0",
    "border-radius": "var(--radius-pill)",
    "background": "var(--surface-2)",
    "box-shadow": "inset 0 0 0 1px var(--hairline-strong)",
    "font-size": "var(--fs-eyebrow)",
    "font-weight": "500",
    "color": "var(--text-muted)",
    "cursor": "pointer",
    "transition": "color var(--mk-dur-fast) var(--mk-ease), background-color var(--mk-dur-fast) var(--mk-ease), box-shadow var(--mk-dur-fast) var(--mk-ease)",
  } },
  { ".mk-nabeeh-pick:hover": {
    "color": "var(--text)",
    "background": "color-mix(in oklab, var(--accent-soft) 40%, var(--surface-2))",
  } },
  { ".mk-nabeeh-pick[aria-pressed=\"true\"]": {
    "background": "var(--accent-soft)",
    "color": "var(--text)",
    "box-shadow": "inset 0 0 0 1px color-mix(in oklab, var(--accent-edge) 50%, transparent)",
  } },
  { "@media (pointer: coarse)": {
    ".mk-nabeeh-pick": { "min-block-size": "2.5rem" },
  } },
  { ".mk-nabeeh-chat .mk-nabeeh-dome-stage": {
    "block-size": "4.5rem",
    "margin-block-start": "0",
  } },
  { ".mk-nabeeh-chat .mk-nabeeh-dome-rise": {
    "transform": "translateY(1.5rem)",
  } },
  { "@keyframes mk-nabeeh-rise": {
    "0%": { "opacity": "0", "transform": "translateY(8px)" },
    "100%": { "opacity": "1", "transform": "translateY(0)" },
  } },
  { "@media (prefers-reduced-motion: reduce)": {
    ".mk-nabeeh-eyes, .mk-nabeeh-float, .mk-nabeeh-orbit-outer, .mk-nabeeh-arena-glow, .mk-nabeeh-halo-arc, .mk-nabeeh-dot-1, .mk-nabeeh-dot-2, .mk-nabeeh-dot-3, .mk-nabeeh-turn[data-active=\"true\"] .mk-nabeeh-bubble-q": {
      "animation": "none",
    },
  } },
];

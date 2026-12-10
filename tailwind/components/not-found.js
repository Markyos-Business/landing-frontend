/*
 * The 404 (src/components/public/NotFoundView.tsx, redesigned 10 Dec 2026).
 *
 * Two pieces only: the outlined numerals Nabeeh sits in front of, and the
 * card link that stretches over its whole card (with its focus ring drawn on
 * the card, since the whole card is the target).
 */
export const notFoundStyles = [
  { ".mk-nf-numerals": {
    "display": "block",
    "direction": "ltr",
    "unicode-bidi": "isolate",
    "font-family": "var(--font-display)",
    "font-size": "clamp(7rem, 22vw, 13rem)",
    "font-weight": "700",
    "line-height": "1",
    "letter-spacing": "-0.05em",
    "font-variant-numeric": "tabular-nums",
    "color": "transparent",
    "-webkit-text-stroke": "1.5px color-mix(in oklch, var(--text) 22%, transparent)",
    /* Fades out toward the bottom, so the line under Nabeeh stays quiet. */
    "mask-image": "linear-gradient(to bottom, black 35%, transparent 100%)",
  } },
  { ".mk-nf-card-link": {
    "color": "var(--text)",
    "text-decoration": "none",
    "outline": "none",
  } },
  /* The whole card is the target; the title is still the one link. */
  { ".mk-nf-card-link::after": {
    "content": '""',
    "position": "absolute",
    "inset": "0",
    "border-radius": "inherit",
  } },
  { ".mk-nf-card-link:focus-visible::after": {
    "outline": "2px solid var(--accent)",
    "outline-offset": "2px",
  } },
];

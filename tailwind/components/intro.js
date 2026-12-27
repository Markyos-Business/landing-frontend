/*
 * The site's opening & route logo transition (src/components/public/intro).
 * Hidden unless its script turns it on, so without JavaScript there is only
 * the page. `border-color` is never drawn: it is how the canvas reads the
 * accent token. `pointer-events: none` keeps navigation hover unblocked while
 * window listeners still skip on any click, wheel, touch or key.
 */
export const introStyles = [
  { ".mk-intro": {
    "position": "fixed",
    "inset": "0",
    "z-index": "90",
    "display": "none",
    "pointer-events": "none",
    "contain": "strict",
    "will-change": "opacity",
    "color": "var(--text)",
    "background-color": "var(--canvas)",
    "border": "0 solid var(--accent)",
  } },
  { ".mk-intro[data-on]": { "display": "block" } },
  /* The canvas carries the ground from here, so its opening shows the page. */
  { ".mk-intro[data-on=\"open\"]": { "background-color": "transparent" } },
  { ".mk-intro > canvas": {
    "display": "block",
    "inline-size": "100%",
    "block-size": "100%",
    "will-change": "transform",
  } },
  { ".mk-intro[data-on=\"skip\"]": {
    "opacity": "0",
    "transition": "opacity 160ms var(--mk-ease)",
  } },
  { "@media print": { ".mk-intro": { "display": "none !important" } } },
];

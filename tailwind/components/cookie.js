/*
 * The cookie banner (src/components/public/CookieBanner.tsx).
 *
 * These rules lived in home-v5.js, which the v6 site retired on 11 Dec 2026;
 * the banner kept rendering with none of them, as bare text and buttons on
 * the page's bottom edge (19 Dec 2026). They are back as their own module so
 * a homepage rewrite can't take them with it.
 */
export const cookieStyles = [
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

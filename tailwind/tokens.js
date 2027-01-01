export const designSystemTokens = [
  /* Landing page aliases for the light palette in themeTokens below. */
  { ":root": {
    /* canvas + panels */
    "--mk-canvas": "var(--canvas)",
    "--mk-panel-1": "var(--canvas)",
    "--mk-panel-2": "var(--surface-2)",
    "--mk-panel-3": "var(--secondary)",
    /* hover / pressed only */
    /* text — hierarchy by opacity, never by colour */
    "--mk-text-1": "var(--text)",
    "--mk-text-2": "var(--text-secondary)",
    "--mk-text-3": "var(--text-muted)",
    "--mk-text-4": "var(--text-faint)",
    /* disabled / decorative only */
    /* lines + fills */
    "--mk-line-strong": "var(--hairline-strong)",
    "--mk-line": "var(--hairline)",
    "--mk-line-subtle": "var(--hairline)",
    "--mk-fill-2": "var(--secondary)",
    "--mk-fill-2-hover": "var(--border)",
    "--mk-scrim": "rgba(0, 0, 0, 0.35)",
    "--mk-glass": "rgba(255, 255, 255, 0.16)",
    /* + backdrop-filter: blur(12px); floating pills only */
    /* signature light — blue core, deep-blue falloff */
    "--mk-blue": "#0033FF",
    "--mk-blue-deep": "#0026C9",
    "--mk-blue-edge": "#7595FF",
    "--mk-blue-soft": "#E5EDFF",
    "--mk-glow": "none",
    "--mk-glow-soft": "none",
    "--mk-glow-inset": "none",
    "--mk-glow-text": "none",
    "--mk-light-pool": "none",
    "--mk-beam": "none",
    "--mk-data-bar": "var(--solid)",
    /* UI-state accents — status dots, tags, chart series, product mocks. Never layout chrome. */
    "--mk-state-approved-soft": "#E4F7EA",
    "--mk-state-review-soft": "#F1EAFE",
    "--mk-state-expiring-soft": "#FDF3DC",
    "--mk-state-rejected-soft": "#FDE8EF",
    "--mk-state-info-soft": "var(--secondary)",
    /* type */
    "--mk-features": "\"cv01\", \"cv05\", \"cv09\", \"cv11\"",
    "--mk-weight-display": "500",
    "--mk-weight-text": "400",
    "--mk-track-display": "-0.04em",
    "--mk-lh-display": "1",
    "--mk-lh-display-2": "1.1",
    "--mk-lh-display-ar": "1.3",
    "--mk-lh-text-ar": "1.6",
    "--mk-d1": "54px",
    "--mk-d2": "44px",
    "--mk-d3": "28px",
    "--mk-d1-mobile": "36px",
    "--mk-d2-mobile": "28px",
    "--mk-t-lead": "18px",
    "--mk-t-caption": "15px",
    "--mk-t-ui": "14px",
    "--mk-t-meta": "12px",
    /* shape */
    "--mk-r-chip": "4px",
    "--mk-r-status": "6px",
    "--mk-r-button": "8px",
    "--mk-r-ui": "15px",
    "--mk-r-blog": "20px",
    "--mk-r-feature": "25px",
    "--mk-r-pill": "999px",
    "--mk-shadow-raised": "var(--lift-blue)",
    /* layout */
    "--mk-container": "1100px",
    "--mk-gutter": "20px",
    "--mk-section-y": "100px",
    "--mk-stack": "60px",
    "--mk-card-pad": "25px",
    "--mk-header-h": "64px",
    /* motion */
    "--mk-ease": "cubic-bezier(0.4, 0, 0.2, 1)",
    /*
     * Slowed on 19 Nov 2026, with everything else on the page.
     *
     * These two are the *interaction* clocks -- a hover scrim, a knob
     * travelling, a chevron turning -- not the entrance ones, and they get
     * the smaller share of the slowdown deliberately. A reveal that takes
     * half again as long reads as considered; a hover that takes half again
     * as long reads as a page that has not noticed the pointer. 1.4x here
     * against 1.5x on the entrances.
     */
    "--mk-dur-fast": "170ms",
    "--mk-dur-base": "250ms",
    /* fades into the canvas — for product imagery */
    "--mk-fade-bottom": "linear-gradient(#000 55%, transparent 100%)",
    "--mk-fade-band": "linear-gradient(transparent 0%, #000 25% 72%, transparent 100%)",
    "--mk-fade-end": "linear-gradient(90deg, #000 60%, transparent 100%)",
  } },
];

export const themeTokens = [
  { ":root, .dark": {
    "color-scheme": "light",
    "--background": "#FFFFFF",
    "--canvas": "#FFFFFF",
    "--card": "#FFFFFF",
    "--card-top": "#FFFFFF",
    "--card-bottom": "#FFFFFF",
    "--surface-0": "#FFFFFF",
    "--surface-1": "#FFFFFF",
    "--surface-2": "#F4F6FA",
    "--surface-3": "#E7EBF2",
    "--popover": "#FFFFFF",
    "--muted": "#F6F6F8",
    "--secondary": "var(--surface-3)",
    "--ghost-fill": "var(--surface-3)",
    "--hairline": "#D9DFEA",
    "--hairline-strong": "#C3CDDF",
    "--border": "var(--hairline)",
    "--track": "var(--hairline)",
    "--foreground": "#0E0F12",
    "--text": "#0E0F12",
    "--card-foreground": "#0E0F12",
    "--text-secondary": "#303849",
    "--text-muted": "#4C5567",
    "--text-faint": "var(--text-muted)",
    "--primary": "var(--mk-blue)",
    "--primary-foreground": "#FFFFFF",
    "--accent": "#111318",
    "--accent-edge": "var(--mk-blue)",
    "--accent-soft": "var(--mk-blue-soft)",
    "--accent-ink": "#FFFFFF",
    "--accent-text": "#0E0F12",
    "--accent-on-soft": "var(--mk-blue-ink)",
    "--mk-blue-ink": "var(--mk-blue)",
    "--ring": "var(--mk-blue)",
    "--solid": "var(--mk-blue)",
    "--solid-from": "var(--mk-blue)",
    "--solid-to": "var(--mk-blue-deep)",
    "--solid-ink": "#FFFFFF",
    "--solid-lip": "inset 0 1px 0 rgb(255 255 255 / .25), var(--shadow-accent)",
    "--glow": "transparent",
    "--shadow-small": "0 2px 4px rgb(16 32 68 / .05), 0 10px 24px -12px rgb(16 32 68 / .14)",
    "--shadow-panel": "0 4px 10px -4px rgb(16 32 68 / .10), 0 24px 52px -20px rgb(24 50 104 / .24)",
    "--shadow-accent": "0 2px 4px rgb(0 40 160 / .12), 0 8px 18px -7px rgb(0 51 255 / .34)",
    "--lift-card": "0 0 0 1px var(--hairline), var(--shadow-small)",
    "--lift-ring": "0 0 0 1px var(--hairline)",
    "--lift-blue": "0 0 0 1px var(--hairline), var(--shadow-panel)",
    "--lift-deep": "none",
    "--mk-demo-ink": "#0E0F12",
    "--mk-demo-pale": "#0E0F12",
    "--mk-demo-dot": "var(--mk-blue)",
    "--mk-demo-line": "#A7B5D0",
    "--mk-demo-pulse": "var(--mk-blue)",
    "--mk-demo-spark": "var(--mk-blue)",
    "--mk-demo-core": "var(--mk-blue)",
    "--mk-demo-bubble": "var(--mk-blue-soft)",
    "--mk-demo-wire": "#B7C6E2",
    "--mk-demo-tile": "var(--canvas)",
    "--mk-demo-tile-on": "var(--mk-blue-soft)",
    "--mk-demo-well": "var(--surface-2)",
    "--mk-demo-field": "#F6F6F8",
    "--mk-deep-near": "#E0EAFF",
    "--mk-deep-far": "#F3F7FF",
    "--mk-on-deep": "#0E0F12",
    "--mk-on-deep-soft": "var(--text-muted)",
    "--mk-state-approved": "#126F35",
    "--mk-state-review": "#6B38E8",
    "--mk-state-expiring": "#8A5A00",
    "--mk-state-rejected": "#BE1250",
    "--mk-state-info": "#0E0F12",
    "--chrome-mark-invert": "none",
    "--solid-hover": "var(--mk-blue-deep)",
    "--accent-ring": "var(--border)",
    "--success": "var(--mk-state-approved)",
    "--danger": "var(--mk-state-rejected)",
    "--warning": "var(--mk-state-expiring)",
    "--status-ink": "var(--solid-ink)",
    "--danger-ink": "var(--solid-ink)",
    /* type -- the brief's section 2 scale, on Inter and Thmanya */
    "--font-site": "var(--font-thmanya), var(--font-inter), var(--font-plex-arabic), system-ui, sans-serif",
    "--font-display": "var(--font-site)",
    "--font-arabic": "var(--font-site)",
    "--font-mono": "ui-monospace, \"SF Mono\", \"Cascadia Code\", Consolas, monospace",
    "--fs-display": "clamp(2.25rem, 5vw, 3.75rem)",
    "--fs-h2": "clamp(1.75rem, 3.6vw, 2.75rem)",
    "--fs-h2-lg": "var(--fs-h2)",
    "--fs-d3": "var(--fs-h2)",
    "--fs-subhead": "clamp(1.25rem, 2vw, 1.625rem)",
    "--fs-h3": "1.125rem",
    "--fs-card-body": "1rem",
    /* 18 -- card titles, at weight 600 */
    "--fs-lead": "clamp(1.0625rem, 1.4vw, 1.1875rem)",
    /* 17 -> 19 -- hero subtitle, card subtitles */
    "--fs-body": "1.125rem",
    /* 18 -- the brief's desktop body base */
    "--fs-ui": "0.875rem",
    /* 14 -- nav, buttons */
    "--fs-eyebrow": "0.8125rem",
    /* 13 -- column heads, meta */
    /*
     * Weights. The brief wins on this: display is 700 and card titles are 600,
     * where the design system capped everything at 500. `WEIGHT_CEILING` in
     * scripts/check-design-rules.mjs was raised to 700 to match, so the gate
     * still fails 800 and 900.
     */
    "--mk-weight-display": "700",
    "--mk-weight-card-title": "600",
    "--mk-weight-text-medium": "500",
    "--mk-weight-text": "400",
    "--g-hero-tracking": "-0.05em",
    /* very tight, Latin only -- Arabic is never tracked */
    "--g-h2-tracking": "-0.022em",
    /* shape -- the brief's section 1 radii */
    "--radius": "0.5rem",
    "--radius-btn": "10px",
    "--radius-card": "20px",
    "--radius-frame": "28px",
    /* big outer frames around product previews */
    "--radius-widget": "14px",
    /* the inner media panel of a bento cell */
    "--radius-pill": "999px",
    /* motion -- the brief's section 5 curves, used instead of the defaults */
    "--ease-out-expo": "cubic-bezier(0.22, 1, 0.36, 1)",
    /* reveals, cards sliding in */
    "--ease-smooth": "cubic-bezier(0.2, 0.7, 0.2, 1)",
    /* hover, small UI */
    "--ease-in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
    /* carousels, progress bars */
    "--ease-standard": "cubic-bezier(0.4, 0, 0.2, 1)",
  } },
];

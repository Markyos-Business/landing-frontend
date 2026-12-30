export const transitionStyles = [
  /* One crossfade per navigation. Keep headings and sticky chrome still. */
  { "@keyframes mk-page-leave": { "to": { "opacity": "0" } } },
  { "@keyframes mk-page-enter": { "from": { "opacity": "0" } } },
  { "::view-transition-old(.mk-page-out)": {
    "animation": "160ms var(--mk-ease) both mk-page-leave",
  } },
  { "::view-transition-new(.mk-page-in)": {
    "animation": "var(--mk-appear) var(--mk-ease) both mk-page-enter",
  } },
  { "::view-transition": {
    "pointer-events": "none",
  } },
  /*
   * Reduced motion.
   *
   * A page transition is the one piece of motion here that is *not* under the
   * reader's hand — it runs because they followed a link, not because they
   * scrolled — and it moves the whole viewport, which the guide names as the
   * most common trigger for motion sensitivity. So it is removed entirely
   * rather than softened, and what is left is the browser's own behaviour: the
   * new page, instantly.
   */
  { "@media (prefers-reduced-motion: reduce)": {
    "::view-transition-old(*), ::view-transition-new(*), ::view-transition-group(*)": {
      "animation-duration": "0s !important",
      "animation-delay": "0s !important",
    },
  } },

  { "@keyframes mk-stagger-up": {
    "from": {
      "opacity": "0",
      "translate": "0 0.5rem",
    },
  } },
  { "@keyframes mk-price-flip": {
    "from": {
      "opacity": "0",
      "translate": "0 0.5rem",
    },
  } },
  { "@keyframes mk-aurora-breathe": {
    "0%, 100%": {
      "opacity": "0.78",
      "scale": "1",
    },
    "50%": {
      "opacity": "1",
      "scale": "1.06",
    },
  } },
  { "@keyframes mk-disclosure-reveal": {
    "from": {
      "opacity": "0",
      "translate": "0 -0.35rem",
    },
  } },

  { ".mk-page-stage": {
    "position": "relative",
  } },
  { "@media (prefers-reduced-motion: no-preference)": [
    { ".mk-aurora-live": {
      "animation": "mk-aurora-breathe 12s ease-in-out infinite",
    } },
    /* Above-the-fold clock cascades work in every browser, not only view() engines */
    { ".mk-load, .mk-seq-load > *": {
      "animation": "mk-stagger-up var(--mk-rise) var(--mk-ease) backwards",
    } },
    { ".mk-seq-load > :nth-child(2)": {
      "animation-delay": "90ms",
    } },
    { ".mk-seq-load > :nth-child(3)": {
      "animation-delay": "180ms",
    } },
    { ".mk-seq-load > :nth-child(4)": {
      "animation-delay": "270ms",
    } },
    { ".mk-seq-load > :nth-child(5)": {
      "animation-delay": "360ms",
    } },
    { ".mk-seq-load > :nth-child(n + 6)": {
      "animation-delay": "450ms",
    } },
    /* Staggered tab panel & card swap entrance */
    { ".mk-stagger-enter > *": {
      "animation": "mk-stagger-up var(--mk-rise) var(--mk-ease) backwards",
      "animation-delay": "calc(var(--stagger-i, 0) * 75ms)",
    } },
    /* Animated billing cycle price ticker */
    { ".mk-price-tick": {
      "animation": "mk-price-flip 320ms cubic-bezier(0.22, 1, 0.36, 1) backwards",
    } },
    /* Smooth disclosure open reveal */
    { "details[open] > :not(summary)": {
      "animation": "mk-disclosure-reveal 260ms cubic-bezier(0.22, 1, 0.36, 1) backwards",
    } },
  ] },
  { ".mk-spot, .mk-plan, .mk-card, .mk-p52-addon, .mk-nabeeh-card, .mk-nabeeh-stage": {
    "position": "relative",
  } },
];

/*
 * Nabeeh (نبيه), the Markyos AI character, for `NabeehFace`
 * (src/components/ui/brand/NabeehFace.tsx). From the designer's kit
 * (Nabeeh web kit, 1 Dec 2026), with the kit's own timings: the site's motion
 * language allows them (docs/design-brief.md §3). The app draws the same face
 * from its own tailwind/nabeeh.js.
 *
 * Every length is in SVG user units (viewBox 0 0 200 200), so it scales with
 * the face. The colours are Nabeeh's own, one version for every background.
 * Reduced motion: the dome never moves and nothing loops; only the eyes and
 * brows change, at once.
 */
const moving = ".nbh-body, .nbh-face, .nbh-eye, .nbh-lid, .nbh-iris, .nbh-brow, .nbh-happy";
const s = (state) => `.nbh[data-state="${state}"]`;

export const nabeehStyles = [
  { ":root": {
    "--mk-nabeeh-tile-from": "#0099ff",
    "--mk-nabeeh-tile-to": "#0055ff",
    "--mk-nabeeh-body-from": "#ffffff",
    "--mk-nabeeh-body-to": "#d3ebff",
    "--mk-nabeeh-iris-1": "#0099ff",
    "--mk-nabeeh-iris-2": "#0055ff",
    "--mk-nabeeh-iris-3": "#00226b",
    "--mk-nabeeh-ink": "#0055ff",
    "--mk-nabeeh-white": "#ffffff",
  } },
  { ".nbh": {
    "display": "block",
    "flex": "none",
    "--nbh-dur": "280ms",
    "--nbh-ease": "cubic-bezier(.4, 0, .2, 1)",
  } },
  { ".nbh *": { "transform-box": "fill-box", "transform-origin": "center" } },
  { ".nbh-stop-tile-a": { "stop-color": "var(--mk-nabeeh-tile-from)" } },
  { ".nbh-stop-tile-b": { "stop-color": "var(--mk-nabeeh-tile-to)" } },
  { ".nbh-stop-body-a": { "stop-color": "var(--mk-nabeeh-body-from)" } },
  { ".nbh-stop-body-b": { "stop-color": "var(--mk-nabeeh-body-to)" } },
  { ".nbh-stop-iris-a": { "stop-color": "var(--mk-nabeeh-iris-1)" } },
  { ".nbh-stop-iris-b": { "stop-color": "var(--mk-nabeeh-iris-2)" } },
  { ".nbh-stop-iris-c": { "stop-color": "var(--mk-nabeeh-iris-3)" } },
  { ".nbh-stop-edge": { "stop-color": "var(--mk-nabeeh-white)" } },
  { ".nbh-white": { "fill": "var(--mk-nabeeh-white)" } },
  { ".nbh-ink": { "stroke": "var(--mk-nabeeh-ink)" } },
  { [moving]: { "transition": "transform var(--nbh-dur) var(--nbh-ease), opacity 160ms ease" } },
  { ".nbh-happy": { "opacity": "0", "transform": "scaleY(.4)" } },

  /* Right to left: the face mirrors, so the glance and raised brow point the right way. */
  { ".nbh:dir(rtl) .nbh-face": { "transform": "scaleX(-1)" } },

  /* Entrance: Nabeeh rises from the bottom edge of its tile. */
  { ".nbh[data-appear] .nbh-body": { "animation": "nbh-rise 560ms cubic-bezier(.2, .8, .2, 1) backwards" } },

  /* Blink, in the calm states only. */
  { [`${s("resting")} .nbh-lid, ${s("listening")} .nbh-lid, ${s("asking")} .nbh-lid`]: {
    "animation": "nbh-blink 5.2s ease-in-out 1.2s infinite",
  } },

  /* Listening: leans in, eyes a little wider, brows lifted. */
  { [`${s("listening")} .nbh-body`]: { "transform": "translateY(-4px)" } },
  { [`${s("listening")} .nbh-eye`]: { "transform": "scale(1.12)" } },
  { [`${s("listening")} .nbh-brow`]: { "transform": "translateY(-7px)" } },

  /* Thinking: irises drift up and to the side, one brow lifts. */
  { [`${s("thinking")} .nbh-iris`]: {
    "transform": "translate(3px, -5px)",
    "animation": "nbh-drift 3.2s ease-in-out var(--nbh-dur) infinite alternate",
  } },
  { [`${s("thinking")} .nbh-brow--l`]: { "transform": "translateY(2px) rotate(6deg)" } },
  { [`${s("thinking")} .nbh-brow--r`]: { "transform": "translateY(-4px) rotate(-10deg)" } },

  /* Asking: one brow raised. */
  { [`${s("asking")} .nbh-brow--l`]: { "transform": "translateY(1px)" } },
  { [`${s("asking")} .nbh-brow--r`]: { "transform": "translateY(-8px) rotate(-12deg)" } },

  /* Pleased: happy closed eyes, brows up, one small lift that settles. */
  { [`${s("pleased")} .nbh-lid`]: { "transform": "scaleY(.15)", "opacity": "0" } },
  { [`${s("pleased")} .nbh-happy`]: { "transform": "none", "opacity": "1" } },
  { [`${s("pleased")} .nbh-brow`]: { "transform": "translateY(-5px)" } },
  { [`${s("pleased")} .nbh-body`]: { "animation": "nbh-lift 640ms var(--nbh-ease) 1" } },

  /* Flagging: rises higher over the edge, glances aside, one brow raised. */
  { [`${s("flagging")} .nbh-body`]: { "transform": "translateY(-10px)" } },
  { [`${s("flagging")} .nbh-iris`]: { "transform": "translate(-7px, 1px)" } },
  { [`${s("flagging")} .nbh-brow--l`]: { "transform": "translateY(3px) rotate(6deg)" } },
  { [`${s("flagging")} .nbh-brow--r`]: { "transform": "translateY(-7px) rotate(-12deg)" } },

  /* 32px and under: thicker brows so they never disappear, no shine. */
  { ".nbh[data-small] .nbh-brow": { "stroke-width": "5.5" } },
  { ".nbh[data-small] .nbh-shine": { "display": "none" } },

  { "@keyframes nbh-rise": { "from": { "transform": "translateY(72px)" }, "to": { "transform": "translateY(0)" } } },
  { "@keyframes nbh-blink": { "0%, 93%, 100%": { "transform": "scaleY(1)" }, "96%": { "transform": "scaleY(.1)" } } },
  { "@keyframes nbh-drift": { "from": { "transform": "translate(3px, -5px)" }, "to": { "transform": "translate(6px, -3px)" } } },
  { "@keyframes nbh-lift": { "0%": { "transform": "translateY(0)" }, "40%": { "transform": "translateY(-7px)" }, "100%": { "transform": "translateY(0)" } } },

  { "@media (prefers-reduced-motion: reduce)": {
    ".nbh *": { "animation": "none !important", "transition-duration": "1ms !important" },
    ".nbh .nbh-body": { "transform": "none !important" },
  } },
];

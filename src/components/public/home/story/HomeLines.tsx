import { homeLines } from "./home-lines";
import css from "./IdentityLayers.module.css";

// Only the two fixed presets from the design kit enter the SVG generator.
const artwork = {
  home: homeLines({ size: 60, count: 26, turn: 80, weight: 2, w: 640, h: 760, x: .42,
    y: .5, span: 8.5, core: "solid", animate: true, fit: "slice" }),
  about: homeLines({ size: 46, count: 13, turn: 120, weight: 2.2, w: 596, h: 596,
    span: 2.9, core: "solid", animate: true }),
};

export function HomeLines({ variant }: { variant: keyof typeof artwork }) {
  return <div aria-hidden="true" className={css[variant]} dangerouslySetInnerHTML={{ __html: artwork[variant] }} />;
}

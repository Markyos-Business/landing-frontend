import Image from "next/image";
import { homeLines } from "./home-lines";
import css from "./IdentityLayers.module.css";

const homeCore = homeLines({ size: 60, count: 0, w: 640, h: 760, x: .42,
  y: .5, core: "solid", fit: "slice" });
const aboutLines = homeLines({ size: 46, count: 13, turn: 120, weight: 2.2,
  w: 596, h: 596, span: 2.9, core: "solid", animate: true });

export function HomeLines({ variant }: { variant: "home" | "about" }) {
  if (variant === "about") {
    return <div aria-hidden="true" className={css.about} dangerouslySetInnerHTML={{ __html: aboutLines }} />;
  }

  return (
    <div aria-hidden="true" className={css.home}>
      <Image
        unoptimized
        fill
        loading="eager"
        alt=""
        src="/brand/patterns/markyos-pattern-home-contours.svg"
        className={css.homeContours}
      />
      <div className={css.homeCore} dangerouslySetInnerHTML={{ __html: homeCore }} />
    </div>
  );
}

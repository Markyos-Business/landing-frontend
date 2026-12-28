import { INTRO_SCRIPT } from "./intro-script";
import { IntroRouter } from "./IntroRouter";

/*
 * The site's opening & route logo transition: the logo builds, then the reader
 * goes through it into the page. See intro-script.ts for performance details
 * and IntroRouter.tsx for between-page transitions.
 *
 * It belongs in the root layout, first in <body>, and not inside a page: a
 * page sits in `.mk-page-stage`, whose filter would make this fixed overlay
 * the size of the page instead of the window.
 */
export function Intro() {
  return (
    <>
      <div id="mk-intro" className="mk-intro" aria-hidden="true" suppressHydrationWarning>
        <canvas suppressHydrationWarning />
      </div>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <IntroRouter />
    </>
  );
}

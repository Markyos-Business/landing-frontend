"use client";

import {
  Fragment,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { choiceKeys } from "./IdentityControls";
import s from "./FeatureStory.module.css";

type Item = { title: string; body: string };
type Walk = {
  items: Item[];
  panels: ReactNode[];
  title: string;
  lead?: string;
  headingId: string;
  layout: "journey" | "explore" | "gallery";
};

export function StoryDirectory({
  items,
  title,
}: {
  items: Item[];
  title: string;
}) {
  const [active, select] = useState(0);
  const id = useId();
  return (
    <div className={s.directory}>
      <div role="group" aria-label={title} className={s.choices}>
        {items.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-controls={id}
            aria-pressed={i === active}
            onClick={() => select(i)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className={s.answer} id={id} aria-live="polite">
        {items.map((item, i) => (
          <div key={item.title} hidden={active !== i}>
            <h3>{item.title}</h3>
            <p className="mk-page-dir">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Explorer({ items, panels, headingId }: Walk) {
  const [active, select] = useState(0);
  const id = useId();
  return (
    <div className={s.explorer}>
      <div className={s.topics} role="group" aria-labelledby={headingId}>
        {items.map(({ title, body }, i) => (
          <button
            key={title}
            type="button"
            aria-controls={id}
            aria-pressed={active === i}
            {...choiceKeys(active === i)}
            onClick={() => select(i)}
          >
            <span className={s.index} dir="ltr" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <strong>{title}</strong>
            <span className={s.description}>{body}</span>
          </button>
        ))}
      </div>
      <div id={id} aria-live="polite" className={s.examples}>
        {items.map(({ title, body }, i) => (
          <div key={title} hidden={active !== i}>
            <div className={s.exhibit}>{panels[i]}</div>
            <p className="mk-page-dir">{body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Normal document scrolling drives the panel. Without motion or JS each
// caption stays paired with its own image in the original reading order.
function Journey({ items, panels }: Walk) {
  const root = useRef<HTMLDivElement>(null);
  const [active, select] = useState(0);
  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const mq = matchMedia(
      "(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
    );
    const chapters = Array.from(host.querySelectorAll("article"));
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (!mq.matches || host.querySelector("dialog[open]")) return;
      const box = host.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      // Switch halfway between consecutive captions, independent of their height.
      const readingLine = innerHeight * .5 + 32;
      let index = 0;
      let previous = 0;
      for (const [i, chapter] of chapters.entries()) {
        const rect = chapter.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        if (i && (previous + center) / 2 > readingLine) break;
        previous = center;
        index = i;
      }
      select(index);
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const change = () => {
      host.toggleAttribute("data-sticky", mq.matches);
      request();
    };
    change();
    mq.addEventListener("change", change);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", request, { passive: true });
        request();
      } else window.removeEventListener("scroll", request);
    });
    observer.observe(host);
    window.addEventListener("resize", request);
    host.addEventListener("close", request, true);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      host.removeEventListener("close", request, true);
      mq.removeEventListener("change", change);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      ref={root}
      className={s.journey}
      style={{ gridTemplateRows: `repeat(${items.length},auto)` }}
    >
      {items.map(({ title, body }, i) => (
        <Fragment key={title}>
          <article data-current={i === active}>
            <span dir="ltr" className={s.count}>
              {String(i + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <h3>{title}</h3>
            <p className="mk-page-dir">{body}</p>
          </article>
          <div className={s.scene} data-current={i === active}>
            <div className={s.exhibit}>{panels[i]}</div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export function StoryWalk(props: Walk) {
  const { title, headingId, layout, lead, items, panels } = props;
  return (
    <section className={s.walk} data-mode={layout} aria-labelledby={headingId}>
      <div className="mk-container">
        <header data-reveal>
          <h2 className="mk-h2 mk-page-dir" id={headingId}>
            {title}
          </h2>
          {lead && <p className="mk-page-dir">{lead}</p>}
        </header>
        {layout === "journey" ? (
          <Journey {...props} />
        ) : layout === "explore" ? (
          <Explorer {...props} />
        ) : (
          <div className={s.gallery}>
            {items.map(({ title, body }, i) => (
              <article key={title} data-reveal>
                <div className={s.exhibit}>{panels[i]}</div>
                <div>
                  <h3>{title}</h3>
                  <p className="mk-page-dir">{body}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

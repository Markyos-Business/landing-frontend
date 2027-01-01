"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { HomeCopy } from "@/content/home";
import { choiceKeys } from "../../pages/blocks/IdentityControls";
import css from "./StoryDiscover.module.css";

// Start and end in weeks, as in the five-week example.
const ranges = [[0, 1.35], [1.1, 2.3], [2.1, 4]] as const;

export function ProjectTimeline({ timeline }: { timeline: HomeCopy["discover"]["timeline"] }) {
  const [current, setCurrent] = useState(0);
  const jump = useRef<(index: number) => void>(() => {});
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const direction = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const bars = el.querySelectorAll("li");
    let frame = 0;
    let selection: { week: number; top: number } | undefined;
    let previous = -1;
    let lastFrame = 0;
    function draw(now: number) {
      frame = 0;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, (.99 - top / window.innerHeight) / .94));
      // A small scroll or the browser bar resizing should not undo a tap.
      if (selection && !calm.matches && Math.abs(scrollY - selection.top) > 60) selection = undefined;
      const target = selection?.week ?? (calm.matches ? .5 : progress * 4.6);
      const delta = target - previous;
      // Ease the indicator and the bars together.
      const follow = !selection && !calm.matches && previous >= 0 &&
        Math.abs(delta) > .004 && Math.abs(delta) < 2;
      const dt = Math.min(40, now - lastFrame);
      lastFrame = now;
      const week = follow ? previous + delta * (1 - Math.exp(-dt / 135)) : target;
      if (follow) frame = requestAnimationFrame(draw);
      if (week === previous) return;
      if (Math.floor(week) !== Math.floor(previous)) setCurrent(Math.floor(week));
      previous = week;
      el.style.setProperty("--now", direction * el.clientWidth * week / 5 + "px");
      bars.forEach((bar, i) => {
        const [start, end] = ranges[i];
        bar.toggleAttribute("data-active", week >= start && (week < end || i === ranges.length - 1));
      });
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(draw); };
    jump.current = index => {
      selection = { week: index + .5, top: scrollY };
      request();
    };
    const resize = () => { previous = -1; request(); };
    request();
    const observer = new IntersectionObserver(([entry]) => {
      window.removeEventListener("scroll", request);
      if (entry.isIntersecting && !calm.matches) window.addEventListener("scroll", request, { passive: true });
      request();
    });
    const observe = () => {
      observer.disconnect();
      observer.observe(el);
    };
    observe();
    window.addEventListener("resize", resize);
    calm.addEventListener("change", observe);
    return () => {
      jump.current = () => {};
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", resize);
      calm.removeEventListener("change", observe);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={css.timeline}>
      <div className={css.weeks} role="group" aria-label={timeline.weeks.join(", ")}>
        {timeline.weeks.map((week, i) => (
          <button key={week} type="button" aria-pressed={current === i}
            {...choiceKeys(current === i)} onClick={() => jump.current(i)}>
            {week}
          </button>
        ))}
      </div>
      <div className={css.track} ref={track}>
        <ol>
          {timeline.bars.map((label, i) => (
            <li key={label} style={{
              "--start": ranges[i][0] * 20 + "%",
              "--width": (ranges[i][1] - ranges[i][0]) * 20 + "%",
            } as CSSProperties}><span>{label}</span></li>
          ))}
        </ol>
      </div>
    </div>
  );
}

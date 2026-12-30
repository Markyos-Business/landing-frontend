"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { HomeCopy } from "@/content/home";
import css from "./StoryDiscover.module.css";

// Start and end in weeks, as in the five-week example.
const ranges = [[0, 1.35], [1.1, 2.3], [2.1, 4]] as const;

export function ProjectTimeline({ timeline }: { timeline: HomeCopy["discover"]["timeline"] }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    const viewport = el?.parentElement;
    if (!el || !viewport) return;
    const direction = getComputedStyle(viewport).direction === "rtl" ? -1 : 1;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const bars = el.querySelectorAll("li");
    let frame = 0;
    let manual = false;
    let touchStart = 0;
    const takeOver = () => { manual = true; };
    const touch = (event: TouchEvent) => { touchStart = event.touches[0].clientX; };
    const swipe = (event: TouchEvent) => {
      if (Math.abs(event.touches[0].clientX - touchStart) > 12) takeOver();
    };
    const wheel = (event: WheelEvent) => {
      if (event.deltaX || event.shiftKey) takeOver();
    };
    function draw() {
      frame = 0;
      if (!el || !viewport) return;
      const top = el.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, (.9 - top / window.innerHeight) / .75));
      const week = calm.matches ? 3.1 : progress * 4.6;
      // On narrow screens keep the playhead visible until the reader pans.
      const width = viewport.clientWidth;
      const trackWidth = el.offsetWidth;
      if (!manual && trackWidth > width) {
        const center = trackWidth * week / 5 - width / 2;
        viewport.scrollLeft = direction * Math.max(0, Math.min(trackWidth - width, center));
      }
      el.style.setProperty("--now", week * 20 + "%");
      bars.forEach((bar, i) => {
        const [start, end] = ranges[i];
        bar.toggleAttribute("data-active", week >= start && (week < end || i === ranges.length - 1));
      });
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    const observer = new IntersectionObserver(([entry]) => {
      window.removeEventListener("scroll", request);
      if (!entry.isIntersecting) manual = false;
      else if (!calm.matches) window.addEventListener("scroll", request, { passive: true });
      request();
    });
    const observe = () => {
      observer.disconnect();
      observer.observe(el);
    };
    observe();
    const events = new AbortController();
    const options = { passive: true, signal: events.signal };
    viewport.addEventListener("wheel", wheel, options);
    viewport.addEventListener("touchstart", touch, options);
    viewport.addEventListener("touchmove", swipe, options);
    viewport.addEventListener("keydown", takeOver, options);
    viewport.addEventListener("mousedown", takeOver, options);
    window.addEventListener("resize", request);
    calm.addEventListener("change", observe);
    return () => {
      events.abort();
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      calm.removeEventListener("change", observe);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={css.timeline} tabIndex={0} role="group" aria-label={timeline.weeks.join(", ")}>
      <ol className={css.weeks}>{timeline.weeks.map(week => <li key={week}>{week}</li>)}</ol>
      <div className={css.track} ref={track}>
        <ol>
          {timeline.bars.map((label, i) => (
            <li key={label} style={{
              "--start": ranges[i][0] * 20 + "%",
              "--width": (ranges[i][1] - ranges[i][0]) * 20 + "%",
            } as CSSProperties}>{label}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

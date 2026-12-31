"use client";

import { useEffect, useRef } from "react";
import css from "./HomeIntro.module.css";

export function HomeIntro() {
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = intro.current;
    const video = layer?.querySelector("video");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    if (!layer || !video || calm.matches || location.hash || scrollY > 0) return;

    const key = "mk-home-mark-v5";
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    const dismiss = () => {
      controller.abort();
      window.clearTimeout(timer);
      delete layer.dataset.active;
      video.pause();
    };

    video.addEventListener("playing", () => {
      layer.dataset.active = "";
      try { sessionStorage.setItem(key, "1"); } catch { /* Storage may be blocked. */ }
    }, { once: true, signal });
    video.addEventListener("ended", dismiss, { signal });
    video.addEventListener("error", dismiss, { signal });
    window.addEventListener("wheel", dismiss, { passive: true, signal });
    window.addEventListener("pointerdown", dismiss, { passive: true, signal });
    window.addEventListener("scroll", dismiss, { passive: true, signal });
    window.addEventListener("keydown", dismiss, { signal });
    window.addEventListener("pagehide", dismiss, { signal });
    calm.addEventListener("change", dismiss, { signal });

    const timer = window.setTimeout(dismiss, 2300);
    video.src = "/brand/motion/intro-mark.mp4";
    video.play().catch(() => { if (!signal.aborted) dismiss(); });
    return dismiss;
  }, []);

  return (
    <div ref={intro} className={css.intro} aria-hidden="true">
      <video muted playsInline preload="none" />
    </div>
  );
}

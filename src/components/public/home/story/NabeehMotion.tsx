"use client";

import { useEffect, useRef } from "react";
import { NabeehFace } from "@/components/ui";
import type { Locale } from "@/lib/i18n/locales";
import css from "./NabeehPreview.module.css";

// Cropped from the official, text-free character area of the two motion posts.
// Play one short expression on arrival. Keep a still face on slow connections.
export function NabeehMotion({ locale, scene, paused }: {
  locale: Locale;
  scene: "asks" | "notices";
  paused: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const clip = ref.current;
    if (!clip || !("IntersectionObserver" in window)) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (!visible || paused || document.hidden || calm.matches) {
        clip.pause();
        return;
      }
      if (!clip.src) clip.src = "/brand/motion/nabeeh-" + scene + ".mp4";
      if (!clip.ended) void clip.play().catch(() => { /* Keep the still face. */ });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5;
      update();
    }, { threshold: .5 });
    observer.observe(clip);
    calm.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      calm.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      clip.pause();
    };
  }, [scene, paused]);

  return (
    <span className={css.character} aria-hidden="true">
      <NabeehFace locale={locale} state={scene === "asks" ? "asking" : "flagging"}
        boxed={false} size={140} label="" />
      <video ref={ref} muted playsInline preload="none"
        onPlaying={event => event.currentTarget.setAttribute("data-playing", "")}
        onError={event => event.currentTarget.removeAttribute("data-playing")} />
    </span>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n/locales";
import css from "./HomeIntro.module.css";

export function HomeIntro({ locale }: { locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const layer = dialog.current;
    const video = layer?.querySelector("video");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    if (!layer || !video || !layer.showModal || calm.matches || location.hash || scrollY > 0) return;

    const key = "mk-home-intro-v5";
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    function dismiss() {
      controller.abort();
      window.clearTimeout(timer);
      video?.pause();
      if (layer?.open) layer.close();
    }

    video.addEventListener("playing", () => {
      try { sessionStorage.setItem(key, "1"); } catch { /* Storage may be blocked. */ }
    }, { once: true, signal });
    video.addEventListener("ended", () => {
      const fade = layer.animate({ opacity: [1, 0] }, { duration: 160, fill: "forwards" });
      fade.onfinish = dismiss;
    }, { signal });
    video.addEventListener("error", dismiss, { signal });
    layer.addEventListener("cancel", dismiss, { signal });
    layer.addEventListener("click", dismiss, { signal });
    window.addEventListener("wheel", dismiss, { passive: true, signal });
    window.addEventListener("touchmove", dismiss, { passive: true, signal });
    window.addEventListener("keydown", dismiss, { signal });
    window.addEventListener("pagehide", dismiss, { signal });
    calm.addEventListener("change", dismiss, { signal });

    const timer = window.setTimeout(dismiss, 3000);
    layer.showModal();
    layer.focus({ preventScroll: true });
    video.src = "/brand/motion/intro-" + locale + ".mp4";
    video.play().catch(() => { if (!signal.aborted) dismiss(); });
    return dismiss;
  }, [locale]);

  return (
    <dialog ref={dialog} className={css.intro} aria-label={locale === "ar" ? "ماركيوس" : "Markyos"}>
      <video muted playsInline aria-hidden="true" />
      <button type="button">{locale === "ar" ? "تخطّي" : "Skip"}</button>
    </dialog>
  );
}

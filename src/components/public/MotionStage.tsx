"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
 * Site-wide progressive motion runtime:
 *   1. Arms cross-browser `[data-reveal]` scroll choreography via
 *      IntersectionObserver (re-synced on every route change). Elements stay
 *      100% visible without JS and under `prefers-reduced-motion: reduce`.
 *   2. Drives a subtle cobalt pointer spotlight (`--mx` / `--my`) across
 *      `.mk-spot`, `.mk-plan`, `.mk-card`, `.mk-p52-addon`, `.mk-nabeeh-card`
 *      and `.mk-nabeeh-stage` cards on fine-pointer devices.
 */

const SPOT_SELECTOR =
  ".mk-spot, .mk-plan, .mk-card, .mk-p52-addon, .mk-nabeeh-card, .mk-nabeeh-stage";

export function MotionStage() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document.documentElement.removeAttribute("data-motion-ready");
      return;
    }

    let observer: IntersectionObserver | null = null;
    // Defer arming past Suspense boundary hydration so SSR attributes never mismatch.
    const timer = window.setTimeout(() => {
      document.documentElement.setAttribute("data-motion-ready", "true");

      const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      const vh = window.innerHeight || 900;

      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.94) {
          el.setAttribute("data-revealed", "true");
        } else {
          el.removeAttribute("data-revealed");
        }
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-revealed", "true");
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.04 },
      );

      for (const el of targets) {
        if (el.getAttribute("data-revealed") !== "true") {
          observer.observe(el);
        }
      }
    }, 120);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !fine) return;

    let raf = 0;
    let activeEl: HTMLElement | null = null;
    let lastX = 0;
    let lastY = 0;

    const flush = () => {
      raf = 0;
      if (!activeEl) return;
      const rect = activeEl.getBoundingClientRect();
      activeEl.style.setProperty("--mx", `${Math.round(lastX - rect.left)}px`);
      activeEl.style.setProperty("--my", `${Math.round(lastY - rect.top)}px`);
    };

    const onMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(SPOT_SELECTOR) : null;
      if (!target) {
        activeEl = null;
        return;
      }
      activeEl = target;
      lastX = event.clientX;
      lastY = event.clientY;
      if (!raf) raf = window.requestAnimationFrame(flush);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}

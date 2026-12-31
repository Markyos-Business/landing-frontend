"use client";

import { useEffect } from "react";
import { smoothWheel } from "./smoothWheel";
import { usePathname } from "next/navigation";

const targets = [
  "[data-reveal]", "[data-p52-reveal]",
  ":is(.mk-hs-features,.mk-hs-who-grid,.mk-hs-plans,.mk-hs-resources) > *",
].join(",");

const panels = "[data-preview-panel], [data-swap]";

// Only animate a block the first time it enters,
// and never hide server-rendered content while waiting for hydration.
export function MotionStage() {
  const pathname = usePathname();

  useEffect(() => {
    // Keep the home intro and animated hero on the browser's native scroll path.
    if (pathname === "/" || pathname === "/en" || pathname === "/ar") return;
    return smoothWheel();
  }, [pathname]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    // Modern browsers scrub previews directly with the scroll position in CSS.
    const selector = CSS.supports("animation-timeline: view()") ? targets : targets + "," + panels;
    const active = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        // Fast jumps, back navigation and hash links should land on readable content.
        if (calm.matches || el.matches(":focus-within") || entry.boundingClientRect.top < innerHeight * .6) continue;
        const panel = el.matches(panels);
        if (!panel && (el.matches("h1,h2") || el.querySelector("h1,h2," + panels))) continue;
        // Stagger adjacent cards, but never displace the page's reading column.
        const card = el.parentElement?.matches(".mk-hs-plans,.mk-hs-resources,.mk-hs-who-grid");
        const motion = el.animate(
          panel || card
            ? [{ translate: "0 20px", opacity: .68 }, { translate: "0 0", opacity: 1 }]
            : [{ opacity: .62 }, { opacity: 1 }],
          { duration: panel || card ? 940 : 620, delay, easing: "cubic-bezier(.2,.65,.26,1)", fill: "backwards" },
        );
        delay = Math.min(150, delay + 75);
        active.set(el, motion);
        motion.onfinish = motion.oncancel = () => active.delete(el);
      }
    }, { rootMargin: "0px 0px -12px 0px" });

    const stop = () => {
      observer.disconnect();
      for (const motion of active.values()) motion.cancel();
      active.clear();
    };
    const start = () => {
      stop();
      if (calm.matches) return;
      for (const el of document.querySelectorAll(selector)) {
        observer.observe(el);
      }
    };
    const focus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const el = event.target.closest(selector);
      if (el) {
        observer.unobserve(el);
        active.get(el)?.cancel();
      }
    };
    const frame = requestAnimationFrame(start);
    document.addEventListener("focusin", focus);
    calm.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("focusin", focus);
      calm.removeEventListener("change", start);
      stop();
    };
  }, [pathname]);

  return null;
}

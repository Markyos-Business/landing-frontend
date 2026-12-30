"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const targets = [
  "[data-reveal]", "[data-p52-reveal]", "[data-swap]",
  ".mk-hs-section > .mk-container > :first-child",
  ".mk-hs-faq-list > *", ".mk-hs-final > .mk-container",
  ":is(.mk-hs-features,.mk-hs-who-grid,.mk-hs-plans,.mk-hs-resources) > *",
].join(",");

// Leave scrolling to the browser. Only animate a block the first time it enters,
// and never hide server-rendered content while waiting for hydration.
export function MotionStage() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        if (calm.matches || el.matches(":focus-within") || entry.boundingClientRect.top < 0) continue;
        const motion = el.animate(
          [{ translate: "0 18px", opacity: .08 }, { translate: "0 0", opacity: 1 }],
          { duration: 600, delay, easing: "cubic-bezier(.45,0,.15,1)", fill: "backwards" },
        );
        delay = Math.min(140, delay + 65);
        active.set(el, motion);
        motion.onfinish = motion.oncancel = () => active.delete(el);
      }
    }, { rootMargin: "0px 0px 12px 0px" });

    const stop = () => {
      observer.disconnect();
      for (const motion of active.values()) motion.cancel();
      active.clear();
    };
    const start = () => {
      stop();
      if (calm.matches) return;
      for (const el of document.querySelectorAll(targets)) {
        if (el.getBoundingClientRect().top > innerHeight) observer.observe(el);
      }
    };
    const focus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const el = event.target.closest(targets);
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

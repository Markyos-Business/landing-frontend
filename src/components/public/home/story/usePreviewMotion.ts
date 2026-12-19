import { useEffect, useRef } from "react";

// Timed animations inside a scroll-driven panel need their own visibility gate.
export function usePreviewMotion(once = false) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const panel = element.closest("[data-preview-panel]");
    if (once) element.setAttribute("data-waiting", "");
    // The panel itself only starts fading in at 30%. Give it time to
    // become readable before starting the independent message/signal clock.
    let observer: IntersectionObserver;
    function observe(target: HTMLDivElement) {
      observer?.disconnect();
      // Cap thresholds against the viewport for landscape phones and zoom.
      const threshold = (el: Element, ratio: number) =>
        ratio * Math.min(1, window.innerHeight / Math.max(1, el.getBoundingClientRect().height));
      const panelThreshold = panel ? threshold(panel, 0.5) : 0;
      const targetThreshold = threshold(target, 0.3);
      let panelReady = !panel;
      let visible = false;
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.target === panel) {
            panelReady = (once && panelReady) || entry.intersectionRatio >= panelThreshold;
          } else {
            visible = entry.intersectionRatio >= targetThreshold;
          }
        }
        target.toggleAttribute("data-playing", visible && panelReady);
        if (visible && panelReady && once) {
          target.removeAttribute("data-waiting");
          observer.disconnect();
          window.removeEventListener("resize", resize);
        }
      }, { threshold: [targetThreshold, panelThreshold] });
      if (panel) observer.observe(panel);
      observer.observe(target);
    }
    const resize = () => observe(element);
    observe(element);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      element.removeAttribute("data-waiting");
      observer.disconnect();
    };
  }, [once]);
  return ref;
}

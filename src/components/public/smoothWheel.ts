const decayMs = 84;

// Smooth discrete wheel detents, never a precision trackpad's own momentum.
function isWheelStep(event: WheelEvent) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return true;
  const pixels = Math.abs(event.deltaY);
  return event.deltaMode === WheelEvent.DOM_DELTA_PIXEL && pixels > 0 &&
    (pixels % 100 === 0 || pixels % 120 === 0);
}

// Menus, form controls and zoomed previews manage their own scrolling.
function usesNativeScroll(event: WheelEvent) {
  for (const node of event.composedPath()) {
    if (!(node instanceof HTMLElement)) continue;
    if (node === document.body || node === document.documentElement) break;
    if (node.matches("dialog, select, textarea, input, [contenteditable]"))
      return true;
    if (
      node.scrollHeight > node.clientHeight &&
      /^(auto|scroll)$/.test(getComputedStyle(node).overflowY)
    ) {
      return true;
    }
  }
  return [document.body, document.documentElement].some((node) =>
    /^(hidden|clip)$/.test(getComputedStyle(node).overflowY),
  );
}

export function smoothWheel() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  const { signal } = listeners;
  let frame = 0;
  let target = 0;
  let position = 0;
  let lastScroll = 0;
  let previousTime = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function step(time: number) {
    frame = 0;
    // Leave anchor jumps, history restoration and outside scrolling alone.
    if (window.scrollY !== lastScroll) return;
    const elapsed = Math.max(0, time - previousTime);
    previousTime = time;
    const remaining = (target - position) * Math.exp(-elapsed / decayMs);
    const settled = Math.abs(remaining) < 0.5;
    position = settled ? target : target - remaining;
    // Use real page scroll so sticky sections and CSS view timelines stay in sync.
    window.scrollTo({ top: position, behavior: "instant" });
    lastScroll = window.scrollY;
    if (!settled) frame = requestAnimationFrame(step);
  }

  function onWheel(event: WheelEvent) {
    if (
      !event.cancelable ||
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
      !isWheelStep(event) ||
      usesNativeScroll(event)
    ) {
      stop();
      return;
    }

    const delta = event.deltaY * (event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1);
    const y = window.scrollY;
    // Reverse immediately instead of making the user fight the previous impulse.
    if (!frame || lastScroll !== y || (target - position) * delta < 0) {
      stop();
      lastScroll = position = target = y;
      previousTime = performance.now();
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    target = Math.max(0, Math.min(max, target + delta));
    event.preventDefault();
    if (!frame) frame = requestAnimationFrame(step);
  }

  function syncPreference() {
    stop();
    window.removeEventListener("wheel", onWheel);
    if (!reduced.matches)
      window.addEventListener("wheel", onWheel, { passive: false, signal });
  }

  syncPreference();
  reduced.addEventListener("change", syncPreference, { signal });
  for (const type of [
    "keydown",
    "pointerdown",
    "touchstart",
    "pagehide",
    "hashchange",
    "popstate",
    "blur",
  ]) {
    window.addEventListener(type, stop, {
      capture: true,
      passive: true,
      signal,
    });
  }
  return () => {
    stop();
    listeners.abort();
  };
}

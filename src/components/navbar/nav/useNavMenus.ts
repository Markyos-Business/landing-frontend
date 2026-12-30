import type { FocusEvent, PointerEvent as ReactPointerEvent } from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

const HOVER_DELAY_MS = 90;
const CLOSE_DELAY_MS = 180;

export function useNavMenus() {
  const [open, setOpen] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const baseId = useId();

  const cancelHover = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  /*
   * Everything stops. For Escape, click-outside and focus leaving the nav.
   *
   * `useCallback` with no dependencies because it touches only refs and the
   * state setter, all of which React guarantees are stable — which lets the
   * listener effect below depend on it honestly instead of silencing the
   * exhaustive-deps rule.
   */
  const closeNow = useCallback(() => {
    cancelHover();
    cancelClose();
    setOpen(null);
  }, []);

  useEffect(
    () => () => {
      cancelHover();
      cancelClose();
    },
    [],
  );

  /*
   * Measure the open panel and hand the frame its geometry.
   *
   * Four custom properties on the nav root, which both the frame and the
   * panels read: `--mk-nav-max` caps a panel before it is measured,
   * `--mk-nav-w` / `--mk-nav-h` are what the frame draws, and `--mk-nav-x` is
   * the horizontal offset both of them share.
   *
   * `--mk-nav-x` is a physical `translate`, not a logical inset, and that is
   * deliberate in a file that otherwise uses logical properties throughout.
   * It is the sum of two numbers — where the trigger sits inside the nav, and
   * how far the panel has to come back to clear the gutter — and both are
   * read off `getBoundingClientRect`, which only speaks in physical pixels.
   * Resolving the direction once, here, is honest; carrying two sign
   * conventions through the arithmetic to re-derive it in CSS would not be.
   *
   * ── Why a panel is anchored to its own trigger and then pulled back ──────
   *
   * A panel starts under the trigger that opened it, which is where the eye
   * already is. A mega panel is far wider than its trigger, so that start
   * position would push it through the page gutter; it is then shifted back
   * until it clears. The two mega panels are both wide enough to end up
   * clamped against the same edge, so they sit in the same place and the
   * frame travels only the difference in their widths — while the Resources
   * list, which is narrow enough to need no shift at all, stays under
   * Resources instead of being dragged across the header to join them.
   */
  useEffect(() => {
    if (open === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeNow();
      triggers.current[open]?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) closeNow();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, closeNow]);

  /*
   * Re-entering anywhere in the nav — including a panel, which is a DOM
   * descendant of this element however it is positioned on screen —
   * cancels a pending close. That is what makes crossing the gap work.
   */
  const onRootPointerEnter = cancelClose;

  const onRootPointerLeave = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelHover();
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(null), CLOSE_DELAY_MS);
  };

  // Tabbing past the last link in a panel closes it. `relatedTarget` is
  // where focus went; if that is still inside the nav, the panel stays.
  const onRootBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      closeNow();
    }
  };

  const onMenuPointerEnter = (i: number, event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    cancelHover();
    cancelClose();
    timer.current = setTimeout(() => setOpen(i), HOVER_DELAY_MS);
  };

  const onTriggerClick = (i: number) => {
    cancelHover();
    cancelClose();
    setOpen(open === i ? null : i);
  };

  return {
    open,
    rootRef,
    triggers,
    baseId,
    onRootPointerEnter,
    onRootPointerLeave,
    onRootBlur,
    closeNow,
    onMenuPointerEnter,
    onTriggerClick,
  };
}

import { useRef, useState, type PointerEvent, type MouseEvent } from "react";

type Grip = {
  pointer: number;
  from: number;
  start: number;
  vertical: boolean;
  stride: number;
  first: number;
  count: number;
  moved: boolean;
};

// Use the original grid geometry throughout a drag. The moving tiles can't
// be used for hit testing since they shift to expose the drop position.
export function usePaletteDrag(move: (from: number, to: number) => void) {
  const grip = useRef<Grip | null>(null);
  const [preview, setPreview] = useState<{
    from: number;
    to: number;
    delta: number;
    vertical: boolean;
    stride: number;
  } | null>(null);
  const suppressClick = useRef(false);

  function start(event: PointerEvent<HTMLDivElement>, from: number) {
    if (!event.isPrimary || event.button !== 0 || grip.current) return;
    suppressClick.current = false;
    const target = event.target as Element;
    const button = target.closest("button");
    if (button && !button.matches(".ct-move,.ct-choose")) return;
    const tiles = event.currentTarget.parentElement!.children;
    const a = tiles[0].getBoundingClientRect();
    const b = tiles[1].getBoundingClientRect();
    const vertical = Math.abs(a.top - b.top) > Math.abs(a.left - b.left);
    const stride = vertical ? b.top - a.top : b.left - a.left;
    if (!stride) return;
    grip.current = {
      pointer: event.pointerId,
      from,
      count: tiles.length,
      vertical,
      stride,
      start: vertical ? event.clientY : event.clientX,
      first: vertical ? a.top + a.height / 2 : a.left + a.width / 2,
      moved: false,
    };
    (button ?? event.currentTarget).setPointerCapture(event.pointerId);
  }
  function position(event: PointerEvent, g: Grip) {
    const coord = g.vertical ? event.clientY : event.clientX;
    const to = Math.min(g.count - 1, Math.max(0, Math.round((coord - g.first) / g.stride)));
    return { from: g.from, to, delta: coord - g.start, vertical: g.vertical, stride: g.stride };
  }
  function update(event: PointerEvent) {
    const g = grip.current;
    if (!g || event.pointerId !== g.pointer) return;
    const next = position(event, g);
    if (!g.moved && Math.abs(next.delta) < 5) return;
    g.moved = true;
    suppressClick.current = true;
    setPreview(next);
  }
  function finish(event: PointerEvent) {
    const g = grip.current;
    if (!g || event.pointerId !== g.pointer) return;
    grip.current = null;
    setPreview(null);
    if (event.type === "pointerup" && g.moved) move(g.from, position(event, g).to);
  }
  function bind(index: number) {
    let transform;
    const lifted = preview?.from === index;
    if (preview) {
      const { from, to, stride, delta, vertical } = preview;
      const offset = lifted
        ? delta
        : index > from && index <= to
          ? -stride
          : index < from && index >= to
            ? stride
            : 0;
      transform = vertical ? `translateY(${offset}px)` : `translateX(${offset}px)`;
    }
    return {
      transform,
      handlers: {
        "data-lifted": lifted,
        onPointerDown: (e: PointerEvent<HTMLDivElement>) => start(e, index),
        onPointerMove: update,
        onPointerUp: finish,
        onPointerCancel: finish,
        onLostPointerCapture: finish,
        onClickCapture: (e: MouseEvent) => {
          if (e.detail && suppressClick.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
      },
    };
  }
  return { bind, dragging: !!preview, source: preview?.from };
}

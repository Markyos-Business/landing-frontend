"use client";

import { useEffect, useRef, useState } from "react";

export function useNabeehDemo() {
  const [active, setActive] = useState(0);
  const [thinking, setThinking] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  function select(index: number) {
    window.clearTimeout(timer.current);
    setActive(index);
    const wait = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setThinking(wait);
    if (wait) timer.current = window.setTimeout(() => setThinking(false), 670);
  }
  return { active, thinking, select };
}

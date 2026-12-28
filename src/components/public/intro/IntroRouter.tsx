"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    __mkPlayIntro?: (mode?: "open" | "route") => void;
  }
}

/*
 * Plays the fast Markyos logo zoom transition when navigating between pages
 * inside the app. Skips initial mount because the inline script in `Intro.tsx`
 * already runs synchronously ahead of hydration.
 */
export function IntroRouter() {
  const pathname = usePathname();
  const prevRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevRef.current === null) {
      prevRef.current = pathname;
      return;
    }
    if (prevRef.current !== pathname) {
      prevRef.current = pathname;
      window.__mkPlayIntro?.("route");
    }
  }, [pathname]);

  return null;
}

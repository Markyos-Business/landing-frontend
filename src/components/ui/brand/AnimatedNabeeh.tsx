"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { NabeehState } from "./NabeehFace";
import type { Locale } from "@/lib/i18n/locales";
import css from "./AnimatedNabeeh.module.css";

// Nabeeh web kit, with the no-box artwork for large faces on a white surface.
const dome = "M26 420 V142 A74 74 0 0 1 174 142 V420 Z";

export function AnimatedNabeeh({ locale, state, label, onNext, className }: {
  locale: Locale;
  state: NabeehState;
  label: string;
  onNext: () => void;
  className: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const u = (name: string) => `url(#nbh-${name}-${id})`;
  const ref = useRef<SVGSVGElement>(null);
  const [listening, setListening] = useState(false);

  // Follow the pointer only within this demo. Mirror the offset with the Arabic face.
  useEffect(() => {
    const svg = ref.current;
    const area = svg?.closest<HTMLElement>("[data-preview]");
    if (!svg || !area) return;
    // The second demo is below the fold. Save its entrance until it can be seen.
    const arrival = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      arrival.disconnect();
      svg.dataset.arriving = "";
    });
    arrival.observe(svg);

    const motion = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      svg.style.removeProperty("--look-x");
      svg.style.removeProperty("--look-y");
    };
    const follow = ({ clientX, clientY, pointerType }: PointerEvent) => {
      if (!motion.matches || pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = svg.getBoundingClientRect();
        const x = (clientX - bounds.left) / bounds.width - .5;
        const y = (clientY - bounds.top) / bounds.height - .56;
        const distance = Math.max(.65, Math.hypot(x, y));
        svg.style.setProperty("--look-x", `${(locale === "ar" ? -4 : 4) * x / distance}px`);
        svg.style.setProperty("--look-y", `${3.5 * y / distance}px`);
      });
    };
    area.addEventListener("pointermove", follow, { passive: true });
    area.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      arrival.disconnect();
      reset();
      area.removeEventListener("pointermove", follow);
      area.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, [locale]);

  return (
    <button type="button" className={className} aria-label={label} title={label}
      onPointerEnter={event => setListening(event.pointerType !== "touch")}
      onPointerLeave={() => setListening(false)}
      onFocus={event => setListening(event.currentTarget.matches(":focus-visible"))}
      onBlur={() => setListening(false)}
      onClick={() => { setListening(false); onNext(); }}>
      <svg ref={ref} className={css.nbh} viewBox="26 54 148 142"
        data-state={listening && state !== "thinking" ? "listening" : state}
        data-dir={locale === "ar" ? "rtl" : "ltr"}
        aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`nbh-body-${id}`} gradientUnits="userSpaceOnUse" x1="40" y1="60" x2="160" y2="210">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#BFDFFF" />
          </linearGradient>
          <radialGradient id={`nbh-iris-${id}`} cx=".4" cy=".35" r=".75">
            <stop offset="0" stopColor="#0099FF" />
            <stop offset=".55" stopColor="#0055FF" />
            <stop offset="1" stopColor="#00226B" />
          </radialGradient>
          <linearGradient id={`nbh-edge-${id}`} gradientUnits="userSpaceOnUse" x1="26" y1="68" x2="174" y2="210">
            <stop offset="0" stopColor="#CFE6FF" />
            <stop offset="1" stopColor="#86C2FF" />
          </linearGradient>
          <filter id={`nbh-soft-${id}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <clipPath id={`nbh-clip-${id}`}>
            <path d={dome} />
          </clipPath>
          <clipPath id={`nbh-eyeL-${id}`}>
            <circle cx="80" cy="134" r="16" />
          </clipPath>
          <clipPath id={`nbh-eyeR-${id}`}>
            <circle cx="122" cy="134" r="16" />
          </clipPath>
        </defs>

        <g className={css["nbh-body"]}>
          <path d={dome} fill={u("body")} />
          <g clipPath={u("clip")}>
            <path d={dome} fill="none" stroke={u("edge")} strokeWidth="7" filter={u("soft")} />
          </g>
          <ellipse cx="66" cy="106" rx="16" ry="8" fill="#FFFFFF" opacity=".55" transform="rotate(-32 66 106)" />
          <g className={css["nbh-face"]}>
            <g className={css["nbh-eye"]}>
              <g className={css["nbh-lid"]}>
                <circle cx="80" cy="134" r="16" fill="#FFFFFF" />
                <g clipPath={u("eyeL")}>
                  <g className={css["nbh-iris"]}>
                    <circle cx="82" cy="136" r="12" fill={u("iris")} />
                    <circle cx="78" cy="130" r="2.7" fill="#FFFFFF" />
                  </g>
                </g>
              </g>
              <path className={css["nbh-happy"]} d="M70 139 q10 -14 20 0" fill="none" stroke="#0055FF" strokeWidth="6" strokeLinecap="round" />
            </g>
            <g className={css["nbh-eye"]}>
              <g className={css["nbh-lid"]}>
                <circle cx="122" cy="134" r="16" fill="#FFFFFF" />
                <g clipPath={u("eyeR")}>
                  <g className={css["nbh-iris"]}>
                    <circle cx="124" cy="136" r="12" fill={u("iris")} />
                    <circle cx="120" cy="130" r="2.7" fill="#FFFFFF" />
                  </g>
                </g>
              </g>
              <path className={css["nbh-happy"]} d="M112 139 q10 -14 20 0" fill="none" stroke="#0055FF" strokeWidth="6" strokeLinecap="round" />
            </g>
            <path className={css["nbh-brow"] + " " + css["nbh-brow--l"]} d="M72 110 q8 -5 16 0" fill="none" stroke="#0055FF" strokeWidth="3.5" strokeLinecap="round" />
            <path className={css["nbh-brow"] + " " + css["nbh-brow--r"]} d="M114 110 q8 -5 16 0" fill="none" stroke="#0055FF" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </button>
  );
}

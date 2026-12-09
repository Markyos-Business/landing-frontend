"use client";

import { useState, type MouseEvent } from "react";
import type { Locale } from "@/lib/i18n/locales";

/*
 * Animated Nabeeh character — Dome rising calmly from the bottom edge of the
 * Markyos cobalt blue tile, never shown whole, never bouncing.
 *
 * Lives under src/components/ui/brand/ as brand artwork alongside Logo.tsx
 * and NabeehDome.tsx. All motion respects prefers-reduced-motion via CSS.
 */

export type NabeehMood = "attentive" | "asking" | "showing" | "respecting" | "thinking";

export function NabeehCharacter({
  size = 136,
  mood = "attentive",
  gaze = { x: 0, y: 0 },
  interactive = false,
  className = "",
  title,
}: {
  size?: number;
  mood?: NabeehMood;
  gaze?: { x: number; y: number };
  interactive?: boolean;
  className?: string;
  title?: string;
}) {
  const [pointerGaze, setPointerGaze] = useState({ x: 0, y: 0 });
  const gx = Math.max(-4.2, Math.min(4.2, gaze.x + pointerGaze.x));
  const gy = Math.max(-3.0, Math.min(3.0, gaze.y + pointerGaze.y));

  const handleMove = (e: MouseEvent<HTMLSpanElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerGaze({ x: nx * 3.4, y: ny * 2.2 });
  };

  const handleLeave = () => {
    if (interactive) setPointerGaze({ x: 0, y: 0 });
  };

  const tiltDeg =
    mood === "asking" ? -3.5 : mood === "showing" ? 2.5 : mood === "respecting" ? 0 : 0;
  const riseY =
    mood === "asking" ? -2.2 : mood === "showing" ? -3.2 : mood === "respecting" ? 1.5 : 0;

  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-mood={mood}
      className={`mk-nabeeh-tile ${className}`}
      style={{
        inlineSize: size,
        blockSize: size,
        borderRadius: Math.round(size * 0.28),
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="block size-full"
      >
        <defs>
          <radialGradient id="mk-nabeeh-tile-glow" cx="50%" cy="18%" r="75%">
            <stop offset="0%" stopColor="#33B5FF" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#0055FF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#002699" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mk-nabeeh-dome-fill" x1="60" y1="30" x2="60" y2="122" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="85%" stopColor="#F2F6FF" />
            <stop offset="100%" stopColor="#DCE8FF" />
          </linearGradient>
        </defs>

        {/* Soft luminous cobalt depth inside tile */}
        <rect width="120" height="120" fill="url(#mk-nabeeh-tile-glow)" />

        {/* Subtle ambient wave arc when showing or thinking */}
        {mood === "showing" || mood === "thinking" ? (
          <path
            d="M28 52C34 34 46 24 60 24C74 24 86 34 92 52"
            stroke="#FFFFFF"
            strokeOpacity="0.28"
            strokeWidth="2"
            strokeLinecap="round"
            className="mk-nabeeh-halo-arc"
          />
        ) : null}

        {/* Thinking / listening three dots softly floating above dome arch */}
        {mood === "thinking" || mood === "asking" ? (
          <g className="mk-nabeeh-dots" aria-hidden="true">
            <circle cx="48" cy="24" r="2.6" fill="#FFFFFF" fillOpacity="0.82" className="mk-nabeeh-dot-1" />
            <circle cx="60" cy="20" r="2.6" fill="#FFFFFF" fillOpacity="0.82" className="mk-nabeeh-dot-2" />
            <circle cx="72" cy="24" r="2.6" fill="#FFFFFF" fillOpacity="0.82" className="mk-nabeeh-dot-3" />
          </g>
        ) : null}

        {/* Dome silhouette rising from the bottom edge, never shown whole */}
        <g
          className="mk-nabeeh-body"
          style={{
            transform: `translate3d(0px, ${riseY}px, 0) rotate(${tiltDeg}deg)`,
            transformOrigin: "60px 118px",
            transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <path
            d="M16 128V78C16 53.7 35.7 34 60 34C84.3 34 104 53.7 104 78V128H16Z"
            fill="url(#mk-nabeeh-dome-fill)"
          />

          {/* Eyes group — tracks gaze & blinks calmly */}
          <g
            style={{
              transform: `translate3d(${gx}px, ${gy}px, 0)`,
              transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {mood === "respecting" ? (
              /* Warm calm smile-arc eyes when respecting your call */
              <g>
                <path
                  d="M40 78C42.2 72.8 49.8 72.8 52 78"
                  stroke="#0F5BFF"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M68 78C70.2 72.8 77.8 72.8 80 78"
                  stroke="#0F5BFF"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            ) : (
              /* Expressive attentive eyes with calm periodic blink */
              <g className="mk-nabeeh-eyes" style={{ transformOrigin: "60px 76px" }}>
                {/* Left eye */}
                <ellipse
                  cx="46"
                  cy={mood === "asking" ? 75.5 : 76}
                  rx={mood === "showing" ? 6.4 : 6}
                  ry={mood === "asking" ? 6.8 : mood === "showing" ? 7.2 : 6.4}
                  fill="#0F5BFF"
                />
                <circle cx="48" cy="73.2" r="1.9" fill="#FFFFFF" fillOpacity="0.92" />

                {/* Right eye */}
                <ellipse
                  cx="74"
                  cy={mood === "asking" ? 77.5 : 76}
                  rx={mood === "asking" ? 5.6 : mood === "showing" ? 6.4 : 6}
                  ry={mood === "asking" ? 5.2 : mood === "showing" ? 7.2 : 6.4}
                  fill="#0F5BFF"
                />
                <circle cx="76" cy="73.6" r="1.8" fill="#FFFFFF" fillOpacity="0.92" />
              </g>
            )}
          </g>
        </g>
      </svg>
    </span>
  );
}

type StageMode = {
  id: NabeehMood;
  label: string;
  line: string;
};

const STAGE_COPY: Record<
  Locale,
  {
    hint: string;
    modes: StageMode[];
  }
> = {
  ar: {
    hint: "اختر حالة لترى تفاعل نبيه",
    modes: [
      {
        id: "attentive",
        label: "يلاحظ",
        line: "يقرأ علامتك كلها قبل أن تسأل، فيلتقط التناقضات والفجوات قبل أن تظهر في السوق.",
      },
      {
        id: "asking",
        label: "يسأل",
        line: "يطرح السؤال الدقيق الذي يجعلك ترى التناقض بنفسك بدل أن يفرض عليك حلاً جاهزاً.",
      },
      {
        id: "showing",
        label: "يُريك",
        line: "يعرض عليك أمثلة وخيارات عملية مبنية على كلمات عميلك واستراتيجيتك المعتمدة.",
      },
      {
        id: "respecting",
        label: "يحترم قرارك",
        line: "إن احتفظت بقرارك، يسجّله بهدوء كسؤال مفتوح ولا يكرّره عليك ولا يغيّر شيئاً وحده.",
      },
    ],
  },
  en: {
    hint: "Pick a state to see Nabeeh respond",
    modes: [
      {
        id: "attentive",
        label: "Notices",
        line: "Reads your whole brand before you ask, catching contradictions and gaps before launch.",
      },
      {
        id: "asking",
        label: "Asks",
        line: "Asks the exact question that helps you spot the tension yourself instead of lecturing.",
      },
      {
        id: "showing",
        label: "Shows",
        line: "Shows grounded examples and options built from your client's own words and strategy.",
      },
      {
        id: "respecting",
        label: "Lets go",
        line: "Keeps your decision intact, logs it calmly as an open question, and never overwrites it.",
      },
    ],
  },
};

export function NabeehHeroStage({ locale }: { locale: Locale }) {
  const copy = STAGE_COPY[locale];
  const [activeIndex, setActiveIndex] = useState(0);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const current = copy.modes[activeIndex] ?? copy.modes[0];

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setGaze({ x: nx * 3.8, y: ny * 2.4 });
  };

  return (
    <div
      className="mk-nabeeh-stage"
      onMouseMove={handleStageMove}
      onMouseLeave={() => setGaze({ x: 0, y: 0 })}
    >
      {/* Central animated character showcase with subtle orbital rings */}
      <div className="mk-nabeeh-arena">
        <span aria-hidden="true" className="mk-nabeeh-orbit-ring mk-nabeeh-orbit-outer" />
        <span aria-hidden="true" className="mk-nabeeh-orbit-ring mk-nabeeh-orbit-inner" />
        <span aria-hidden="true" className="mk-nabeeh-arena-glow" />

        <div className="relative z-[2] mk-nabeeh-float">
          <NabeehCharacter
            size={148}
            mood={current.id}
            gaze={gaze}
            title={locale === "ar" ? "شخصية نبيه المتحركة" : "Animated Nabeeh character"}
          />
        </div>
      </div>

      {/* Interactive state controls + live caption */}
      <div className="mk-nabeeh-stage-foot">
        <div role="tablist" aria-label={copy.hint} className="flex flex-wrap justify-center gap-2">
          {copy.modes.map((mode, idx) => (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              onClick={() => setActiveIndex(idx)}
              className="mk-nabeeh-tab mk-bidi"
            >
              <span className="mk-nabeeh-tab-num" aria-hidden="true">
                {`0${idx + 1}`}
              </span>
              <span>{mode.label}</span>
            </button>
          ))}
        </div>

        <p
          key={current.id}
          className="mk-page-dir mk-price-tick mt-4 text-center text-[length:var(--fs-ui)] leading-[1.7] text-[var(--text-secondary)]"
        >
          {current.line}
        </p>
      </div>
    </div>
  );
}

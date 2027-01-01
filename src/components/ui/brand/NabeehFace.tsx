import Image from "next/image";

/**
 * Nabeeh's expressions (designer's kit, 1 Dec 2026). What each is for:
 * resting: nothing happening · listening: the person is typing ·
 * thinking: a request is running · asking: Nabeeh asked a question ·
 * pleased: a draft accepted, a task done well (about 2s, never looped) ·
 * flagging: a contradiction or open risk was found (also say it in words).
 */
type NabeehState = "resting" | "listening" | "thinking" | "asking" | "pleased" | "flagging";

const NABEEH_STATES: readonly NabeehState[] = ["resting", "listening", "thinking", "asking", "pleased", "flagging"];

/** Spoken names per state, for a face that stands alone. */
const NABEEH_LABELS: Record<"en" | "ar", Record<NabeehState, string>> = {
  en: {
    resting: "Nabeeh",
    listening: "Nabeeh is listening",
    thinking: "Nabeeh is thinking",
    asking: "Nabeeh has a question",
    pleased: "Nabeeh is pleased",
    flagging: "Nabeeh noticed something",
  },
  ar: {
    resting: "نبيه",
    listening: "نبيه يستمع",
    thinking: "نبيه يفكر",
    asking: "نبيه عنده سؤال",
    pleased: "نبيه مسرور",
    flagging: "نبيه لاحظ شيئًا",
  },
};

type NabeehFaceProps = {
  state?: NabeehState;
  /** Width and height in px: 24–32 inline, 40–48 beside a heading, 96–160 for a hero. */
  size?: number;
  /** Language of the spoken name, which follows the state ("Nabeeh is listening"). */
  locale?: "en" | "ar";
  /** Overrides the spoken name; "" hides the face, for when text beside it already says "Nabeeh". */
  label?: string;
  boxed?: boolean;
  className?: string;
};

// External SVGs isolate each face's gradients and clip paths, even in hidden menus.
function NabeehFace({ state = "resting", locale = "en", size = 64, boxed = true, label, className }: NabeehFaceProps) {
  return (
    <Image
      unoptimized
      src={`/brand/nabeeh/${boxed ? "in-box" : "no-box"}/nabeeh-${state}-${locale}.svg`}
      width={size}
      height={boxed ? size : Math.round(size * 128 / 148)}
      alt={label ?? NABEEH_LABELS[locale][state]}
      className={className}
      style={{ flex: "none", height: "auto" }}
    />
  );
}

export { NabeehFace, NABEEH_LABELS, NABEEH_STATES };
export type { NabeehFaceProps, NabeehState };

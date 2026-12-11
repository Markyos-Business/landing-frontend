import { NabeehFace, type NabeehState } from "./NabeehFace";

/*
 * Nabeeh as copy v6 places him, drawn from the designer's kit.
 *
 * Copy v6 (9 Dec 2026) shipped its own drawing of Nabeeh with five moods. The
 * official character is the designer's kit (Nabeeh web kit, 1 Dec 2026), which
 * the app and the site both use as `NabeehFace`. This keeps v6's name and
 * props, so its pages are unchanged, and draws the kit: one character
 * everywhere. Each v6 mood is the kit's nearest state.
 */
export type NabeehMood = "attentive" | "asking" | "showing" | "respecting" | "thinking";

const STATE: Record<NabeehMood, NabeehState> = {
  attentive: "listening",
  asking: "asking",
  showing: "pleased",
  respecting: "resting",
  thinking: "thinking",
};

export function NabeehCharacter({
  size = 136,
  mood = "attentive",
  className = "",
  title,
}: {
  size?: number;
  mood?: NabeehMood;
  /** v6's pointer gaze; the kit's face keeps its own eyes. Accepted, unused. */
  gaze?: { x: number; y: number };
  interactive?: boolean;
  className?: string;
  title?: string;
}) {
  return <NabeehFace state={STATE[mood]} size={size} label={title ?? ""} className={className} />;
}

import { NabeehFace } from "./NabeehFace";

/*
 * Nabeeh's small avatar beside a line he speaks (copy v6), drawn from the
 * designer's kit like every other Nabeeh: the resting face, without the
 * entrance, since it sits in running text.
 */
export function NabeehDome({ size = 40, className = "", title }: { size?: number; className?: string; title?: string }) {
  return <NabeehFace state="resting" size={size} label={title ?? ""} appear={false} className={className} />;
}

"use client";

import type { ReactNode } from "react";
import s from "./BrandDemo.module.css";

export function Cup({ children }: { children: ReactNode }) {
  return (
    <div className={s.cup}>
      <div className={s.paper}>{children}</div>
      <div className={s.lid} />
    </div>
  );
}

export function Swatches({
  label,
  colors,
  choice,
  setChoice,
  id,
}: {
  label: string;
  colors: string[];
  choice: number;
  setChoice: (i: number) => void;
  id: string;
}) {
  return (
    <div role="group" aria-label={label} className={s.swatches}>
      {colors.map((name, i) => (
        <button
          type="button"
          key={name}
          aria-label={name}
          title={name}
          aria-controls={id}
          aria-pressed={choice === i}
          onClick={() => setChoice(i)}
        />
      ))}
    </div>
  );
}

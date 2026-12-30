"use client";

import type { KeyboardEvent, ReactNode } from "react";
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
          {...choiceKeys(choice === i)}
          onClick={() => setChoice(i)}
        />
      ))}
    </div>
  );
}

export function choiceKeys(selected: boolean) {
  return {
    tabIndex: selected ? 0 : -1,
    onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
      const button = event.currentTarget;
      const options = Array.from(button.parentElement!.querySelectorAll("button"));
      const i = options.indexOf(button);
      const forward = button.matches(":dir(rtl)") ? -1 : 1;
      const positions: Record<string, number> = {
        ArrowDown: i + 1, ArrowUp: i - 1, ArrowRight: i + forward,
        ArrowLeft: i - forward, Home: 0, End: options.length - 1,
      };
      const target = positions[event.key];
      if (target === undefined) return;
      event.preventDefault();
      const next = options[(target + options.length) % options.length];
      next.focus();
      next.click();
    },
  };
}

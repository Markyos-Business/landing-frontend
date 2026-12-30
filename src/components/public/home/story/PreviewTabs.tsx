import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/locales";

export function PreviewTabs({ id, label, locale, className, items, active, select, vertical }: {
  id: string;
  label: string;
  locale: Locale;
  className: string;
  items: ReactNode[];
  active: number;
  select: (index: number) => void;
  vertical?: boolean;
}) {
  const forward = locale === "ar" ? -1 : 1;
  return (
    <div className={className} role="tablist" aria-label={label} aria-orientation={vertical ? "vertical" : "horizontal"}>
      {items.map((item, i) => (
        <button type="button" key={i} id={id + "-" + i} role="tab" aria-controls={id}
          aria-selected={i === active} tabIndex={i === active ? 0 : -1}
          onClick={() => select(i)}
          onKeyDown={event => {
            const positions: Record<string, number> = {
              ArrowDown: i + 1, ArrowUp: i - 1, ArrowRight: i + forward,
              ArrowLeft: i - forward, Home: 0, End: items.length - 1,
            };
            const target = positions[event.key];
            if (target === undefined) return;
            event.preventDefault();
            const index = (target + items.length) % items.length;
            event.currentTarget.parentElement?.querySelectorAll("button")[index]?.focus();
            select(index);
          }}>
          {item}
        </button>
      ))}
    </div>
  );
}

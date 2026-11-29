"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Billing, Tab } from "@/lib/pricing/v5";

/*
 * The two choices the pricing page is about: which tab (Freelancers ·
 * Studios · Companies) and which billing period. Three sections read them
 * (the cards, "When you need more", and the comparison), so they live in
 * one provider rather than in each.
 *
 * The tab is in the address (`?for=`), so a link can preselect it. The page
 * is static, so the server renders the first tab; the address is read on
 * the client through an external store, which hydrates against the server
 * snapshot and then switches without an effect or a flash of state.
 */

const TABS: Tab[] = ["freelancers", "studios", "companies"];

function readTab(): Tab {
  const v = new URLSearchParams(window.location.search).get("for");
  return TABS.includes(v as Tab) ? (v as Tab) : "freelancers";
}
const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
};

type State = { tab: Tab; setTab: (t: Tab) => void; billing: Billing; setBilling: (b: Billing) => void };
const Ctx = createContext<State | null>(null);

export function PricingProvider({ children }: { children: ReactNode }) {
  const fromUrl = useSyncExternalStore(subscribe, readTab, () => "freelancers" as Tab);
  const [chosen, setChosen] = useState<Tab | null>(null);
  const [billing, setBilling] = useState<Billing>("monthly");
  const tab = chosen ?? fromUrl;

  const setTab = useCallback((next: Tab) => {
    setChosen(next);
    // Keep the address shareable, without a navigation or a history entry.
    const url = new URL(window.location.href);
    url.searchParams.set("for", next);
    window.history.replaceState(window.history.state, "", url);
  }, []);

  const value = useMemo(() => ({ tab, setTab, billing, setBilling }), [tab, setTab, billing]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePricing(): State {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePricing outside PricingProvider");
  return v;
}

/*
 * A segmented control on the site's `.mk-switch` track: a tab list for the
 * audience (it swaps what the page shows) and a radio group for billing (it
 * changes a value). Arrow keys move between options; the knob slides with a
 * physical translate carried by `--mk-dir`, as in BillingSwitch.
 */
export function Segmented<T extends string>({
  role,
  label,
  value,
  onChange,
  options,
  controls,
}: {
  role: "tablist" | "radiogroup";
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { id: T; label: ReactNode }[];
  /** tablist only: the id of the panel the tabs control. */
  controls?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const index = Math.max(0, options.findIndex((o) => o.id === value));
  const item = role === "tablist" ? "tab" : "radio";

  const move = (to: number) => {
    const next = (to + options.length) % options.length;
    onChange(options[next].id);
    ref.current?.querySelectorAll<HTMLButtonElement>(`[role="${item}"]`)[next]?.focus();
  };

  return (
    <div
      ref={ref}
      role={role}
      aria-label={label}
      className="mk-switch"
      style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}
    >
      <span
        aria-hidden="true"
        className="mk-switch-knob"
        style={{
          inlineSize: `calc((100% - 8px) / ${options.length})`,
          transform: `translateX(calc(${index * 100}% * var(--mk-dir)))`,
        }}
      />
      {options.map((o, i) => {
        const on = i === index;
        return (
          <button
            key={o.id}
            type="button"
            role={item}
            {...(role === "tablist"
              ? { "aria-selected": on, "aria-controls": controls, id: `tab-${o.id}` }
              : { "aria-checked": on })}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.id)}
            onKeyDown={(e) => {
              const rtl = document.dir === "rtl";
              const to: Record<string, number> = {
                [rtl ? "ArrowLeft" : "ArrowRight"]: i + 1,
                [rtl ? "ArrowRight" : "ArrowLeft"]: i - 1,
                Home: 0,
                End: options.length - 1,
              };
              if (e.key in to) {
                e.preventDefault();
                move(to[e.key]);
              }
            }}
            className="mk-switch-item mk-bidi"
            // `.mk-switch-item[aria-checked]` styles the active label; tabs use aria-selected.
            data-on={on}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

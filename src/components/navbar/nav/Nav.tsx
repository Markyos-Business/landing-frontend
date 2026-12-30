"use client";

import Link from "next/link";
import { useEffect } from "react";
import type { NavItemCopy } from "@/content/types";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { Icon } from "@/components/ui";
import { useNavMenus } from "./useNavMenus";
import { MegaPanel } from "./MegaPanel";
import { ListPanel } from "./ListPanel";
import css from "../Header.module.css";

export function Nav({ items, locale }: { items: NavItemCopy[]; locale: Locale }) {
  const { open, rootRef, triggers, baseId, onRootPointerEnter, onRootPointerLeave,
    onRootBlur, closeNow, cancelHover, onMenuPointerEnter, onTriggerClick } = useNavMenus();

  useEffect(() => {
    const header = rootRef.current?.closest("header");
    const update = () => header?.toggleAttribute("data-scrolled", window.scrollY > 40);
    const mobile = matchMedia("(max-width: 980px)");
    update();
    window.addEventListener("scroll", update, { passive: true });
    mobile.addEventListener("change", closeNow);
    return () => {
      window.removeEventListener("scroll", update);
      mobile.removeEventListener("change", closeNow);
    };
  }, [closeNow, rootRef]);

  return (
    <div ref={rootRef} className={css.navigation} onPointerEnter={onRootPointerEnter}
      onPointerLeave={onRootPointerLeave} onBlur={onRootBlur}
      onClick={event => { if (event.target instanceof Element && event.target.closest("a")) closeNow(); }}>
      {items.map((item, i) => {
        if (!item.groups?.length && !item.links?.length) {
          return <Link key={item.href} href={localeHref(locale, item.href)} onPointerEnter={event => onMenuPointerEnter(null, event)} onPointerLeave={cancelHover} onFocus={closeNow}>
            <span className={css.label} data-label={item.label}>{item.label}</span>
          </Link>;
        }
        const Panel = item.groups?.length ? MegaPanel : ListPanel;
        const id = `${baseId}-panel-${i}`;
        return (
          <div key={item.href} onPointerLeave={cancelHover} onPointerEnter={event => onMenuPointerEnter(i, event)}>
            <button type="button" ref={node => { triggers.current[i] = node; }}
              aria-expanded={open === i} aria-controls={id} onClick={() => onTriggerClick(i)}>
              <span className={css.label} data-label={item.label}>{item.label}</span>
              <Icon name="chevron" size={14} />
            </button>
            <Panel id={id} hidden={open !== i} item={item} locale={locale} />
          </div>
        );
      })}
    </div>
  );
}

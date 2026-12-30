"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { NavCopy } from "@/content/types";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { Icon, NabeehFace } from "@/components/ui";
import css from "./Header.module.css";
import { LangSwitch } from "./LangSwitch";

export function MobileNav({ copy, locale }: { copy: NavCopy; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [panelTop, setPanelTop] = useState<number | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  /*
   * Where the panel's top edge goes.
   *
   * It used to be `top-14` — a hard-coded 56px, commented as "the header's
   * own height". The header is 64px, and an announcement bar sits above it,
   * so on an unscrolled page the header's real bottom edge is around 156px.
   * The panel was starting 100px too high and covering the header, including
   * the button that closes it. Opening the menu on a phone was a trap: the
   * Escape handler below is no help without a keyboard, and the only way out
   * was to follow a link to somewhere you had not asked to go.
   *
   * Measured rather than named, because the number depends on whether the
   * announcement bar is showing and on how far the page has scrolled when
   * the menu opens. Reading it once per opening is enough: the effect below
   * locks body scroll, so the header cannot move while the panel is up.
   */
  useEffect(() => {
    if (!open) return;
    const header = toggleRef.current?.closest("header");
    if (!header) return;
    const update = () => {
      if (window.innerWidth > 980) setOpen(false);
      else setPanelTop(Math.round(header.getBoundingClientRect().bottom));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    /*
     * The open sheet behaves as a modal (A11Y-1, 5 Dec review).
     *
     * Body scroll is locked behind it, so a focused link in the page under it
     * is a focused link nobody can see: Tab used to walk 32 steps through the
     * hidden page. Tab and Shift+Tab now cycle through the close button and
     * the sheet's visible controls (a closed <details> hides its rows), and
     * Escape hands focus back to the button that opened the sheet rather than
     * leaving it on a link that has just disappeared.
     */
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const toggle = toggleRef.current;
      const panel = document.getElementById(panelId);
      if (!toggle || !panel) return;
      const inPanel = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), summary, [tabindex]:not([tabindex='-1'])"),
      ).filter((el) => el.getClientRects().length > 0);
      const ring = [toggle, ...inPanel];
      const at = ring.indexOf(document.activeElement as HTMLElement);
      const last = ring.length - 1;
      if (at === -1 || (event.shiftKey ? at === 0 : at === last)) {
        event.preventDefault();
        ring[event.shiftKey ? last : 0].focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    // The panel scrolls on its own; letting the page scroll behind it means
    // closing the menu leaves you somewhere you did not choose to be.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [open, panelId]);

  return (
    <>
      <button ref={toggleRef} type="button" aria-expanded={open} aria-controls={panelId}
        aria-label={copy.menuLabel} onClick={() => setOpen(v => !v)} className={css.toggle}>
        <i /><i />
      </button>
      <nav id={panelId} hidden={!open} aria-label={copy.menuLabel} className={css.drawer}
        style={panelTop === null ? undefined : { insetBlockStart: panelTop }}
        onClick={event => { if ((event.target as Element).closest("a")) setOpen(false); }}>
        {copy.items.map(item => item.groups?.length || item.links?.length ? (
          <details key={item.href}>
            <summary>{item.label}<Icon name="chevron" size={16} /></summary>
            <ul>
              {item.featured && (
                <li>
                  <Link href={localeHref(locale, item.featured.href)}>
                    {item.featured.kind === "nabeeh" && <NabeehFace locale={locale} size={32} label="" />}
                    {item.featured.title}
                  </Link>
                </li>
              )}
              {item.groups?.map(group => (
                <li key={group.heading}>
                  {group.items.map(row => (
                    <Link key={row.href} href={localeHref(locale, row.href)}>{row.title}</Link>
                  ))}
                  {group.more && <Link href={localeHref(locale, group.more.href)}>{group.more.label}</Link>}
                </li>
              ))}
              {item.links?.map(link => (
                <li key={link.href}><Link href={localeHref(locale, link.href)}>{link.label}</Link></li>
              ))}
            </ul>
          </details>
        ) : <Link key={item.href} href={localeHref(locale, item.href)}>{item.label}</Link>)}
        <Link prefetch={false} href={localeHref(locale, "/login")}>{copy.login}</Link>
        <LangSwitch locale={locale} label={copy.languageLabel} />
        <Link className="mk-btn mk-solid" prefetch={false} href={localeHref(locale, "/start")}>{copy.startFree}</Link>
      </nav>
    </>
  );
}

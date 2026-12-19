import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon, NabeehDome } from "@/components/ui";
import { localeHref } from "@/lib/i18n/href";
import type { PanelProps } from "./types";

/*
 * Structured multi-column mega menu (Circle-inspired layout in Markyos dark
 * cobalt palette): category columns with icons + 1-line descriptions, optional
 * end-edge spotlight cards, and optional bottom quick-action strip.
 */

export function MegaPanel({ id, hidden, item, locale, panelRef }: PanelProps) {
  const groups = item.groups ?? [];
  const spotlights = item.spotlights ?? [];
  const footerBar = item.footerBar ?? [];
  const labelled = item.grouping !== "stage";

  return (
    <div
      id={id}
      hidden={hidden}
      ref={panelRef}
      data-open={!hidden}
      className="mk-nav-panel mk-mega-panel"
      style={{ "--mk-nav-cols": groups.length } as CSSProperties}
    >
      <div className="mk-mega-shell">
        <div className="mk-mega-main">
          <div className="mk-mega-cols" data-cols={groups.length}>
            {groups.map((group) => (
              <div key={group.heading} className="mk-mega-col">
                {labelled ? <p className="mk-mega-heading mk-bidi">{group.heading}</p> : null}

                <ul className="mk-mega-list">
                  {group.items.map((entry) => (
                    <li key={entry.title}>
                      <Link href={localeHref(locale, entry.href)} className="mk-mega-item">
                        {entry.icon ? (
                          <span className="mk-mega-icon" aria-hidden="true">
                            <Icon name={entry.icon} size={17} />
                          </span>
                        ) : null}
                        <span className="mk-mega-copy">
                          <span className="mk-mega-title-row">
                            <span className="mk-mega-title mk-bidi">{entry.title}</span>
                            {entry.badge ? (
                              <span className="mk-mega-badge mk-bidi">{entry.badge}</span>
                            ) : null}
                          </span>
                          {entry.line ? (
                            <span className="mk-mega-line mk-bidi">{entry.line}</span>
                          ) : null}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {group.more ? (
                  <Link href={localeHref(locale, group.more.href)} className="mk-nav-more">
                    <span className="mk-bidi">{group.more.label}</span>
                  </Link>
                ) : null}
              </div>
            ))}
          </div>

          {footerBar.length ? (
            <div className="mk-mega-footer">
              {footerBar.map((entry) => (
                <Link key={entry.href} href={localeHref(locale, entry.href)} className="mk-mega-footer-item">
                  <span className="mk-mega-footer-icon" aria-hidden="true">
                    <Icon name={entry.icon} size={16} />
                  </span>
                  <span className="mk-mega-copy">
                    <span className="mk-mega-footer-title mk-bidi">{entry.title}</span>
                    <span className="mk-mega-line mk-bidi">{entry.line}</span>
                  </span>
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        {spotlights.length ? (
          <aside className="mk-mega-spotlights">
            {spotlights.map((spot) => (
              <Link key={spot.href} href={localeHref(locale, spot.href)} className="mk-mega-spot">
                <span className="mk-mega-spot-eyebrow mk-bidi">{spot.eyebrow}</span>
                <div className={`mk-mega-spot-visual mk-mega-spot-${spot.kind}`} aria-hidden="true">
                  {spot.kind === "nabeeh" ? (
                    <NabeehDome size={44} />
                  ) : spot.kind === "mcp" ? (
                    <span className="mk-mega-spot-glyph">
                      <Icon name="sync" size={22} />
                      <span className="mk-mega-spot-tag">MCP</span>
                    </span>
                  ) : (
                    <span className="mk-mega-spot-glyph">
                      <Icon name="rocket" size={22} />
                    </span>
                  )}
                </div>
                <span className="mk-mega-spot-title mk-bidi">{spot.title}</span>
                <span className="mk-mega-spot-body mk-bidi">{spot.body}</span>
              </Link>
            ))}
          </aside>
        ) : null}
      </div>
    </div>
  );
}

import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon, NabeehDome } from "@/components/ui";
import { localeHref } from "@/lib/i18n/href";
import type { PanelProps } from "./types";
import { MenuFeature } from "./MenuFeature";

export function MegaPanel({ id, hidden, item, locale, panelRef }: PanelProps) {
  const groups = item.groups ?? [];
  const labelled = item.grouping !== "stage";

  return (
    <div
      id={id}
      hidden={hidden}
      ref={panelRef}
      data-open={!hidden}
      className="mk-nav-panel mk-mega-panel"
      style={{
        "--mk-nav-cols": groups.length,
        "--mk-nav-rows": Math.max(1, ...groups.map((group) => group.items.length)),
      } as CSSProperties}
    >
      <div className="mk-mega-cols" data-cols={groups.length}>
        {groups.map((group) => (
          <div key={group.heading} className="mk-mega-col">
            {labelled ? <p className="mk-mega-heading mk-bidi">{group.heading}</p> : null}

            <ul className="mk-mega-list">
              {group.items.map((entry) => (
                <li key={entry.title}>
                  <Link href={localeHref(locale, entry.href)} className="mk-mega-item">
                    {entry.icon === "nabeeh" ? (
                      <NabeehDome size={32} className="mt-[0.1rem] shrink-0" />
                    ) : entry.icon ? (
                      <span className="mk-mega-icon" aria-hidden="true">
                        <Icon name={entry.icon} size={21} />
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
      {item.featured ? (
        <div className="mk-mega-rail">
          <MenuFeature feature={item.featured} locale={locale} />
        </div>
      ) : null}
    </div>
  );
}

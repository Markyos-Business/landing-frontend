import Link from "next/link";
import { localeHref } from "@/lib/i18n/href";
import type { PanelProps } from "./types";
import { MenuFeature } from "./MenuFeature";
import css from "../Header.module.css";

export function MegaPanel({ id, hidden, item, locale }: PanelProps) {
  const feature = item.featured;
  return (
    <div id={id} className={css.panel} inert={hidden} aria-hidden={hidden}>
      <div className={css.columns}>
        {feature?.kind === "nabeeh" && <MenuFeature feature={feature} locale={locale} />}
        {item.groups?.map((group, index) => (
          <div key={group.heading}>
            <h2>{group.heading}</h2>
            <ul>
              {group.items.map(entry => (
                <li key={entry.href}>
                  <Link href={localeHref(locale, entry.href)}>
                    <b>{entry.title} {entry.badge}</b>
                    {entry.line && <span>{entry.line}</span>}
                  </Link>
                </li>
              ))}
              {index === 1 && feature?.kind === "colors" && (
                <li><MenuFeature feature={feature} locale={locale} /></li>
              )}
              {group.more && <li><Link href={localeHref(locale, group.more.href)}>{group.more.label}</Link></li>}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

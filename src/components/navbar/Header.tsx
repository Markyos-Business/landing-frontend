import Link from "next/link";
import type { NavCopy } from "@/content/types";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { Logo } from "@/components/ui";
import { LangSwitch } from "./LangSwitch";
import { Nav } from "./nav";
import { MobileNav } from "./MobileNav";
import css from "./Header.module.css";

export function Header({ copy, locale }: { copy: NavCopy; locale: Locale }) {
  return (
    <header className={css.header}>
      <div className={css.row}>
        <Link href={localeHref(locale, "/")} className={css.brand} aria-label={locale === "ar" ? "ماركيوس" : "Markyos"}>
          <Logo locale={locale} height={28} title="" />
        </Link>
        <nav aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main"}>
          <Nav items={copy.items} locale={locale} />
        </nav>
        <div className={css.actions}>
          <LangSwitch locale={locale} label={copy.languageLabel} />
          <Link href={localeHref(locale, "/login")} prefetch={false}>{copy.login}</Link>
          <Link href={localeHref(locale, "/start")} prefetch={false} className="mk-btn mk-btn-sm mk-solid">
            {copy.startFree}
          </Link>
          <MobileNav copy={copy} locale={locale} />
        </div>
      </div>
    </header>
  );
}

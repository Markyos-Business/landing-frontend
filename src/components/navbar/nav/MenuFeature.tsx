import Link from "next/link";
import type { NavItemCopy } from "@/content/types";
import { NabeehFace } from "@/components/ui";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import css from "../Header.module.css";

export function MenuFeature({ feature, locale }: {
  feature: NonNullable<NavItemCopy["featured"]>;
  locale: Locale;
}) {
  const nabeeh = feature.kind === "nabeeh";
  return (
    <Link className={css.feature} href={localeHref(locale, feature.href)}>
      {nabeeh ? <NabeehFace locale={locale} state="listening" size={56} label="" /> :
        <span className={css.palette} aria-hidden="true" />}
      <div>
        {!nabeeh && <span>{feature.eyebrow}</span>}
        <b>{feature.title}{nabeeh && (locale === "ar" ? "، " : ", ") + feature.eyebrow}</b>
        <span className={css.description}>{feature.line}</span>
      </div>
      {!nabeeh && feature.badge && <small>{feature.badge}</small>}
    </Link>
  );
}

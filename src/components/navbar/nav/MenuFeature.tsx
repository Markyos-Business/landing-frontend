import Image from "next/image";
import Link from "next/link";
import type { NavItemCopy } from "@/content/types";
import { NabeehCharacter } from "@/components/ui";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import styles from "./MenuFeature.module.css";

export function MenuFeature({
  feature,
  locale,
}: {
  feature: NonNullable<NavItemCopy["featured"]>;
  locale: Locale;
}) {
  return (
    <Link className={styles.feature} href={localeHref(locale, feature.href)}>
      <span className="mk-mega-heading">{feature.eyebrow}</span>
      <span className={styles.card}>
        {feature.kind === "colors" ? (
          <Image
            className={styles.image}
            src="/images/tools/color-tool-menu.webp"
            alt=""
            width={800}
            height={424}
            unoptimized
          />
        ) : (
          <span className={styles.character} aria-hidden="true">
            <NabeehCharacter size={120} mood="showing" />
          </span>
        )}
        <span className={styles.label}>
          <span>{feature.title}</span>
          {feature.badge ? <span className={styles.badge}>{feature.badge}</span> : null}
        </span>
      </span>
      <span className={styles.description}>{feature.line}</span>
    </Link>
  );
}

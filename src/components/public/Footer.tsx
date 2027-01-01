import Link from "next/link";
import type { FooterCopy } from "@/content/types";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { LangSwitch } from "@/components/navbar/LangSwitch";
import { Logo } from "@/components/ui";
import { Icon } from "@/components/ui/primitives/Icon";

const socialLinks = [
  { icon: "instagram", label: "Instagram", ar: "إنستغرام", href: "https://www.instagram.com/markyoshub/" },
  { icon: "linkedin", label: "LinkedIn", ar: "لينكدإن", href: "https://www.linkedin.com/company/markyoshub/" },
] as const;

/*
 * The footer, copy v6 (9 Dec 2026), laid out as the reference draws it.
 *
 * The lockup and its line at the start edge, then five columns: Product, For,
 * Resources, Company and Legal. The legal links stopped being a grey row
 * under everything and became the fifth column, which is the reference's
 * order. The foot carries the copyright and the language switch.
 *
 * Every column heading is a real heading, so the five link groups are
 * navigable as a list rather than as a run of loose links.
 */

export function Footer({ copy, locale, hidden }: { copy: FooterCopy; locale: Locale; hidden?: Set<string> }) {
  const columns = copy.legalHeading ? [...copy.columns, { heading: copy.legalHeading, links: copy.legal }] : copy.columns;
  return (
    <footer className="mk-footer">
      <div className="mk-container pt-16 pb-10">
        <div className="mk-seq mk-seq-end grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-10 lg:grid-cols-7">
          <div className="col-span-2 flex flex-col items-start gap-3">
            <Link href={localeHref(locale, "/")} className="py-2"><Logo locale={locale} height={28} /></Link>
            <p className="mk-bidi text-[length:var(--fs-ui)] text-[var(--text-muted)]">{copy.line}</p>
            <div className="flex gap-2">
              {socialLinks.map(({ icon, label, ar, href }) => (
                <a
                  key={icon}
                  href={href}
                  aria-label={locale === "ar" ? ar : label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-xl border border-[var(--hairline-strong)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--mk-blue-ink)] focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Icon name={icon} size={22} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.heading} aria-labelledby={`footer-${column.heading}`}>
              <h2
                id={`footer-${column.heading}`}
                className="mk-bidi mb-3 text-[length:var(--fs-ui)] font-medium text-[var(--text)] sm:mb-4"
              >
                {column.heading}
              </h2>
              {/* The padding below adds 14px to each link and the spacing
                  drops by the same, so the column looks identical and every
                  link is a 33px target instead of a 19px one. On a touch
                  screen the padding grows to make each row 44px, because
                  `.mk-tap`'s 44px hit area overlapped its neighbour by 8px
                  on the desktop pitch (A11Y-4). */}
              <ul className="space-y-0">
                {/* A short page exposes the whole link directory on load. Fetch
                    each destination on navigation to avoid speculative request bursts. */}
                {column.links.filter((link) => !hidden?.has(link.href)).map((link) => (
                  <li key={`${column.heading}-${link.label}`}>
                    <Link
                      href={localeHref(locale, link.href)}
                      prefetch={false}
                      className="mk-bidi mk-tap block py-[0.4375rem] [@media(pointer:coarse)]:py-3 text-[length:var(--fs-ui)] text-[var(--text-muted)] transition-colors hover:text-[var(--mk-blue-ink)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mk-rise mk-rise-end mk-rule pt-6 mt-12 flex flex-wrap items-center justify-between gap-4 sm:mt-16">
          <p className="mk-bidi text-[length:var(--fs-eyebrow)] text-[var(--text-muted)]">{copy.copyright ?? copy.line}</p>
          <LangSwitch locale={locale} label="Language" />
        </div>
      </div>
    </footer>
  );
}

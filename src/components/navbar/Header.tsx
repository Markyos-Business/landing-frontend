import Link from "next/link";
import type { NavCopy, SiteCopy } from "@/content/types";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { Logo } from "@/components/ui";
import { LangSwitch } from "./LangSwitch";
import { Nav } from "./nav";
import { MobileNav } from "./MobileNav";

/*
 * The header.
 *
 * Site copy v5 §1.1: logo and tagline, then Solutions ▾, Platform ▾, Brand
 * Brain, Pricing, Resources, and at the end Log in, Start free and the
 * language switch, in that order.
 *
 * The nav sits immediately after the logo rather than centred in the bar,
 * which is where the design reference puts it. The difference matters more
 * than it sounds: a centred nav reads as a site with equal destinations, and
 * a nav anchored to the logo reads as a product with a way in.
 *
 * Three client islands and nothing else: the two dropdowns (Nav), the phone
 * menu (MobileNav), and the language switch, which needs the current path so
 * it can offer the same page in the other language. Everything around them is
 * server-rendered.
 */

export function Header({ copy, chips, locale }: { copy: NavCopy; chips: SiteCopy["chips"]; locale: Locale }) {
  return (
    /*
     * A gradient, and a blur on a pseudo-element.
     *
     * This comment used to say "opaque, and deliberately not blurred", and
     * gave the reason: `backdrop-filter` makes an element the containing
     * block for its `position: fixed` descendants, so the phone menu below
     * was being sized against a 64px header instead of the viewport and
     * collapsed to nothing. Found by opening the menu.
     *
     * That is a reason about where the filter goes. `.mk-site-header::before`
     * carries it now -- a pseudo-element has no descendants, so the menu
     * resolves against the viewport as it always did, which `check:nav`
     * asserts on every build. The rule and its workings are in
     * tailwind/components/nav.js.
     */
    <header className="mk-site-header">
      {/*
       * v5 §1.1: a floating pill, content-width, sticky, with a blurred
       * backdrop. The header is the sticky band; the pill inside it is the
       * visible object, inset from the viewport edge and as wide as the
       * page's content column.
       */}
      <div className="mk-container">
        <div className="mk-nav-pill flex h-[var(--mk-header-h)] items-center gap-3 lg:gap-6">
          <Link href={localeHref(locale, "/")} className="flex shrink-0 items-center gap-3 [@media(pointer:coarse)]:min-h-11" aria-label={locale === "ar" ? "ماركيوس" : "Markyos"}>
            {/* Masked `currentColor`; `locale` picks the Arabic lockup (§12). */}
            <Logo locale={locale} height={24} className="text-[var(--text)]" title="" />
            {/* Hidden below 810px (v5 §1.1), and between 1024 and 1280,
                where the five desktop items need the room. */}
            <span className="mk-nav-tagline mk-bidi" aria-hidden>
              {copy.tagline}
            </span>
          </Link>

          <nav aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main"} className="-mx-3 hidden lg:block">
            <Nav items={copy.items} chips={chips} locale={locale} />
          </nav>

          {/* `ms-auto`, not `ml-auto`: in Arabic this group sits on the left. */}
          <div className="ms-auto flex items-center gap-2.5 sm:gap-4">
            <Link
              href={localeHref(locale, "/login")}
              prefetch={false}
              className="mk-bidi hidden py-1 text-[length:var(--fs-ui)] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)] lg:block"
            >
              {copy.login}
            </Link>

            <Link href={localeHref(locale, "/start")} prefetch={false} className="mk-btn mk-btn-sm mk-solid">
              <span className="mk-bidi">{copy.startFree}</span>
            </Link>

            {/* Last, per v5 §1.1. Below 360px the phone menu carries it. */}
            <span className="max-[22.5rem]:hidden">
              <LangSwitch locale={locale} label={copy.languageLabel} />
            </span>

            <MobileNav copy={copy} chips={chips} locale={locale} />
          </div>
        </div>
      </div>
    </header>
  );
}

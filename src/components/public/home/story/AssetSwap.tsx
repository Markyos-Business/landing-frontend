"use client";

import { ZarookLogo } from "@/components/ui/brand/ZarookLogo";
import { zarookExample } from "@/content/zarook";
import { useEffect, useRef, useState } from "react";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";
import css from "./AssetSwap.module.css";

type Guide = HomeCopy["build"]["guide"];

function SampleLogo({ locale, changed }: { locale: Locale; changed: boolean }) {
  return (
    <div className={css.logo}>
      <span><ZarookLogo locale={locale} ground="maroon" decorative={changed} /></span>
      <span aria-hidden={!changed}><ZarookLogo locale={locale} ground="orange" decorative={!changed} /></span>
    </div>
  );
}

export function AssetSwap({ guide, locale }: { guide: Guide; locale: Locale }) {
  const [changed, setChanged] = useState(false);
  const [updated, setUpdated] = useState(false);
  const [revision, setRevision] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function replace() {
    window.clearTimeout(timer.current);
    setChanged(value => !value);
    setRevision(value => value + 1);
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setUpdated(instant);
    if (!instant) timer.current = window.setTimeout(() => setUpdated(true), 1300);
  }

  const { asset } = guide;
  return (
    <div className={css.swap} data-changed={changed} data-swap="">
      <div className={css.window}>
        <div className={css.bar}>{asset.library}</div>
        <div className={css.body}>
          <SampleLogo locale={locale} changed={changed} />
          <div className={css.meta}>
            <strong>{asset.name}</strong>
            <button type="button" className="mk-btn mk-btn-sm mk-outline"
              aria-pressed={changed} onClick={replace}>{asset.action}</button>
          </div>
        </div>
      </div>
      <div className={css.wire} aria-hidden="true">
        {revision > 0 && <i key={revision} />}
      </div>
      <div className={css.window}>
        <div className={css.bar} dir="ltr">
          <bdi>{guide.domain}</bdi>
          <span className={css.badge} dir="auto">{zarookExample[locale]}</span>
        </div>
        <div className={css.body}>
          <div className={css.palette}>
            <SampleLogo locale={locale} changed={changed} />
            <i /><i />
          </div>
          <div className={css.meta}>
            <span>{guide.tabs.join(locale === "ar" ? "، " : ", ")}</span>
            <span role="status">{updated && <span className={css.badge}>{asset.updated}</span>}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

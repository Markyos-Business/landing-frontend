"use client";

import { useId, useState, useSyncExternalStore } from "react";

/*
 * The cookie banner, site copy v5.3 Part E (Cookies · banner): Accept ·
 * Essential only · Settings. The choice is one first-party cookie
 * (`mk-consent=all|essential`, a year), which is itself essential: without
 * it the banner would ask again on every page.
 *
 * What "optional" covers today is the page-view beacon in Analytics.tsx,
 * which reads the same cookie and sends nothing until it says `all`.
 *
 * The decision lives in an external store, like the announcement bar: the
 * server renders no banner, and the first client render already knows
 * whether one is owed, so it never flashes for someone who has chosen.
 */

export type Consent = "all" | "essential";
const COOKIE = "mk-consent";
const EVENT = "mk-consent-change";

export function readConsent(): Consent | null {
  const m = document.cookie.match(/(?:^|; )mk-consent=(all|essential)/);
  return m ? (m[1] as Consent) : null;
}

function writeConsent(value: Consent) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${value}; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeConsent(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

type Copy = {
  text: string;
  buttons: string[];
  settings: { title: string; essential: string; essentialNote: string; analytics: string; analyticsNote: string; save: string };
};

export function CookieBanner({ copy }: { copy: Copy }) {
  // "unset" on the server: no banner in the HTML, none flashed after.
  const consent = useSyncExternalStore(subscribeConsent, () => readConsent() ?? "unset", () => "set");
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const panelId = useId();
  const [accept, essential, settings] = copy.buttons;

  if (consent !== "unset") return null;

  return (
    <div className="mk-cookie" role="region" aria-label={copy.settings.title}>
      <p className="mk-bidi">{copy.text}</p>
      {open ? (
        <div id={panelId} className="mk-cookie-panel">
          <p className="mk-bidi font-medium">{copy.settings.title}</p>
          <label className="mk-cookie-row">
            <input type="checkbox" checked disabled />
            <span className="mk-bidi">
              <b className="font-medium">{copy.settings.essential}</b> {copy.settings.essentialNote}
            </span>
          </label>
          <label className="mk-cookie-row">
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
            <span className="mk-bidi">
              <b className="font-medium">{copy.settings.analytics}</b> {copy.settings.analyticsNote}
            </span>
          </label>
        </div>
      ) : null}
      <div className="mk-cookie-actions">
        {open ? (
          <button type="button" className="mk-btn mk-btn-sm mk-solid" onClick={() => writeConsent(analytics ? "all" : "essential")}>
            <span className="mk-bidi">{copy.settings.save}</span>
          </button>
        ) : (
          <>
            <button type="button" className="mk-btn mk-btn-sm mk-solid" onClick={() => writeConsent("all")}>
              <span className="mk-bidi">{accept}</span>
            </button>
            <button type="button" className="mk-btn mk-btn-sm mk-outline" onClick={() => writeConsent("essential")}>
              <span className="mk-bidi">{essential}</span>
            </button>
            <button type="button" className="mk-btn mk-btn-sm mk-outline" aria-expanded={false} aria-controls={panelId} onClick={() => setOpen(true)}>
              <span className="mk-bidi">{settings}</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}

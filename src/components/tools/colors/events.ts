import type { ColorFormat } from "@/lib/tools/colors/engine";
import { readConsent } from "@/components/public/CookieBanner";

type Name = "tool_viewed" | "tool_started" | "result_shown" | "result_copied" | "result_downloaded";
type Format = ColorFormat | "css" | "shade" | "png" | "pdf";
export function track(event: Name, format?: Format) {
  if (
    readConsent() !== "all" ||
    navigator.doNotTrack === "1" ||
    ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
  )
    return;
  const target = window as Window & { dataLayer?: object[] };
  (target.dataLayer ??= []).push({
    event,
    tool: "colors",
    locale: document.documentElement.lang,
    ...(format ? { format } : {}),
  });
}

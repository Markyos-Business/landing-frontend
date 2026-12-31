import Image from "next/image";
import { zarookAssets } from "@/content/zarook";
import type { Locale } from "@/lib/i18n/locales";

export function ZarookLogo({
  locale,
  ground = "light",
  className,
  symbol = false,
  decorative = false,
}: {
  locale: Locale | "bilingual";
  ground?: "light" | "maroon" | "orange" | "green";
  className?: string;
  symbol?: boolean;
  decorative?: boolean;
}) {
  const file = symbol
    ? `symbol-${ground === "light" || ground === "orange" ? "maroon" : "cream"}`
    : `logo-${locale}-on-${ground}`;
  const [width, height] = symbol ? [419, 325]
    : locale === "en" ? [1849, 348]
    : locale === "bilingual" ? [926, 597] : [926, 435];

  return (
    <Image
      unoptimized
      className={className}
      src={`${zarookAssets}/zarook-${file}.svg`}
      width={width}
      height={height}
      style={{ objectFit: "contain", width: "100%", height: "auto" }}
      alt={decorative ? "" : locale === "ar" ? "زاروك" : "Zarook"}
    />
  );
}

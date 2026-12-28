import { Inter, IBM_Plex_Sans_Arabic } from "next/font/google";
import localFont from "next/font/local";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const thmanya = localFont({
  src: [
    // WOFF2 (lossless, about a third of the .otf size), and no Light: nothing
    // on the site sets weight 300. Three preloaded files, not four at 240 KB.
    { path: "./fonts/thmanyahsans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/thmanyahsans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/thmanyahsans-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-thmanya",
  // Thmanya also contains Latin letters. Restrict its coverage so a single
  // stack can render Arabic first and still use Inter for Latin and digits.
  declarations: [
    {
      prop: "unicode-range",
      value: "U+0600-06FF, U+0750-077F, U+0870-089F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF",
    },
  ],
  adjustFontFallback: false,
  display: "swap",
});

export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
  // A fallback behind Thmanya: fetched only if a glyph needs it, never
  // preloaded ahead of the page's CSS on a slow connection.
  preload: false,
});

export const fontVariables = `${inter.variable} ${thmanya.variable} ${plexArabic.variable}`;

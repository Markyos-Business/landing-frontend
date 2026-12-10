import arCompany from "./ar/company.json";
import enCompany from "./en/company.json";

/*
 * The 404's words, for both 404 pages (src/app/[lang]/not-found.tsx inside an
 * edition, src/app/global-not-found.tsx outside both). Site copy v5.3 Part E
 * Page 7, read from content/{ar,en}/company.json.
 */
export type NotFoundCopy = { title: string; home: string; links: { label: string; href: string }[] };

const from = (c: typeof enCompany.notFound): NotFoundCopy => ({ title: c.headline, home: c.home.label, links: c.links });

export const NOT_FOUND_COPY: Record<"ar" | "en", NotFoundCopy> = {
  ar: from(arCompany.notFound),
  en: from(enCompany.notFound),
};

import arCompany from "./ar/company.json";
import enCompany from "./en/company.json";

/*
 * The 404's words, for the global 404 (a path outside both editions).
 * Site copy v5.3 Part E Page 7, read from content/{ar,en}/company.json, the
 * same strings src/app/[lang]/not-found.tsx renders.
 */
type NotFoundCopy = { title: string; body?: string; home: string; links: { label: string; href: string }[] };

const from = (c: typeof enCompany.notFound): NotFoundCopy => ({ title: c.headline, home: c.home.label, links: c.links });

export const NOT_FOUND_COPY: Record<"ar" | "en", NotFoundCopy> = {
  ar: from(arCompany.notFound),
  en: from(enCompany.notFound),
};

import arCompany from "./ar/company.json";
import enCompany from "./en/company.json";
import type { IconName } from "@/components/ui/primitives/Icon";

/*
 * The 404's words, for both 404 pages (src/app/[lang]/not-found.tsx inside an
 * edition, src/app/global-not-found.tsx outside both), read from
 * content/{ar,en}/company.json. Site copy v5.3 Part E Page 7 gave the
 * headline and the way home; the body, the second button and the four
 * destination cards came with the 404 redesign of 10 Dec 2026.
 */
export type NotFoundCopy = {
  eyebrow: string;
  title: string;
  body: string;
  home: string;
  secondary: { label: string; href: string };
  cardsLabel: string;
  cards: { title: string; line: string; href: string; icon: IconName }[];
};

const from = (c: typeof enCompany.notFound): NotFoundCopy => ({
  eyebrow: c.eyebrow,
  title: c.headline,
  body: c.body,
  home: c.home.label,
  secondary: c.secondary,
  cardsLabel: c.cardsLabel,
  cards: c.cards.map((card) => ({ ...card, icon: card.icon as IconName })),
});

export const NOT_FOUND_COPY: Record<"ar" | "en", NotFoundCopy> = {
  ar: from(arCompany.notFound),
  en: from(enCompany.notFound),
};

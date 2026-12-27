import type {
  FeatureOverview,
  FeatureDemo,
  FeatureScreen,
  PageDoc,
} from "../../types";
import { CTA, HOME, PLATFORM, SOLUTIONS } from "../_shared";

type FeaturePage = FeatureOverview & {
  path: string;
  opener?: FeatureDemo;
  shortTitle: string;
  title: string;
  description: string;
  headline: string;
  lead: string;
  faq: { q: string; a: string }[];
  closing: string;
} & ({ screen: FeatureScreen; chat?: never } | { chat: true; screen?: never });

export function featurePage({
  path,
  shortTitle,
  title,
  description,
  headline,
  opener,
  lead,
  screen,
  chat,
  faq,
  closing,
  ...overview
}: FeaturePage): PageDoc {
  const buttons = [CTA.startFree];
  const exampleInHero =
    opener === "reply" || opener === "language" || opener === "prompt";
  return {
    path,
    shortTitle,
    title,
    description,
    breadcrumbs:
      path === "/platform"
        ? [HOME]
        : [HOME, path.startsWith("/platform/") ? PLATFORM : SOLUTIONS],
    blocks: [
      {
        kind: "hero",
        title: headline,
        lead,
        screen,
        chat,
        buttons,
        opener,
        sample: exampleInHero ? overview.example : undefined,
      },
      {
        kind: "featureSection",
        ...overview,
        exampleInHero,
        supportingScreen: screen,
      },
      { kind: "faq", title: "أسئلة شائعة", items: faq },
      { kind: "cta", title: closing, buttons },
    ],
  };
}

import type {
  FeatureOverview,
  FeatureDemo,
  FeatureScreen,
  PageDoc,
} from "../types";
import * as ar from "../ar/_shared";
import * as en from "../en/_shared";
import { localize, type Translate } from "../localize";
import { makeScreens } from "./screens";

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

const languages = { ar, en };
const screens = {
  ar: makeScreens(localize("ar")),
  en: makeScreens(localize("en")),
};

export function featurePage(
  content: (
    t: Translate,
    screens: ReturnType<typeof makeScreens>,
  ) => FeaturePage,
) {
  function build(locale: keyof typeof languages): PageDoc {
    const { CTA, HOME, PLATFORM, SOLUTIONS } = languages[locale];
    const t = localize(locale);
    const {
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
    } = content(t, screens[locale]);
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
        {
          kind: "faq",
          title: t("أسئلة شائعة", "Frequently asked questions"),
          items: faq,
        },
        { kind: "cta", title: closing, buttons },
      ],
    };
  }
  return { ar: build("ar"), en: build("en") };
}

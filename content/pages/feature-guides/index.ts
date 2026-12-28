import { companies } from "./companies";
import { studios } from "./studios";
import { freelancers } from "./freelancers";
import { platform } from "./platform";
import { visualIdentity } from "./visual-identity";
import { guidelineSites } from "./guideline-sites";
import { strategyHub } from "./strategy-hub";
import { assets } from "./assets";
import { toneChecker } from "./tone-checker";
import { brandVoice } from "./brand-voice";
import { discovery } from "./discovery";
import { clientHandoff } from "./client-handoff";
import { mockupBuilder } from "./mockup-builder";
import { leadershipAlignment } from "./leadership-alignment";
import { clientProjects } from "./client-projects";
import { brandHub } from "./brand-hub";
import { companyRollout } from "./company-rollout";
import { arabic } from "./arabic";
import { mcp } from "./mcp";

// Nabeeh has its own Next.js route.
export function featureGuides(locale: "ar" | "en") {
  return new Map(
    [
      companies,
      studios,
      freelancers,
      platform,
      visualIdentity,
      guidelineSites,
      strategyHub,
      assets,
      toneChecker,
      brandVoice,
      discovery,
      clientHandoff,
      mockupBuilder,
      leadershipAlignment,
      clientProjects,
      brandHub,
      companyRollout,
      arabic,
      mcp,
    ].map((page) => [page[locale].path, page[locale]]),
  );
}

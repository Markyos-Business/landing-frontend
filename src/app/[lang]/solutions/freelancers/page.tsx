import { getCopyFor } from "@/lib/i18n/dictionary";
import { AudiencePage } from "@/components/public/v5/AudiencePage";
import { solutionsCopy } from "@/components/public/v5/copy";
import { langOf, staticLangs, v5Metadata, type LangProps } from "@/components/public/v5/route";

// Site copy v5.3 Part B: /solutions/freelancers, on the shared audience template.
export const generateStaticParams = staticLangs;

export async function generateMetadata({ params }: LangProps) {
  const locale = await langOf(params);
  const c = (await solutionsCopy(locale)).freelancers;
  return v5Metadata(locale, "/solutions/freelancers", c.meta, c.hero.headline);
}

export default async function Page({ params }: LangProps) {
  const locale = await langOf(params);
  const { chips } = await getCopyFor(locale);
  return <AudiencePage audience="freelancers" locale={locale} chips={chips} />;
}

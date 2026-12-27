import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/locales";
import { brandTitle, pageMetadata } from "@/lib/seo";
import { Button } from "@/components/ui";
type Props = { params: Promise<{ lang: string }> };
const title = { ar: "سيكولوجية الألوان في العلامة التجارية", en: "How the brand color generator works" };
const intro = {
  ar: "كيف ننتقل من صفات العلامة إلى لوحة ألوان؟ تعرّف على اختيارات التصميم وراء المولّد، وما نعرفه عن ارتباط الألوان بالمشاعر وحدود هذه المعرفة.",
  en: "How brand traits become a palette, which decisions come from design practice and what research into color associations can tell us.",
};
export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return pageMetadata({
    locale: lang,
    path: "/tools/colors/methodology",
    title: brandTitle(lang, title[lang]),
    description: intro[lang],
  });
}
const studies = [
  [
    "Jonauskaite et al. (2020)",
    "10.1177/0956797620948810",
    "التشابه والفروق الثقافية",
    "Shared and local associations",
  ],
  ["Jonauskaite et al. (2024)", "10.1111/bjop.12687", "أسماء الألوان والمشاعر", "Color terms and emotions"],
  [
    "Wilms & Oberfeld (2018)",
    "10.1007/s00426-017-0880-8",
    "الدرجة والإضاءة والتشبّع",
    "Hue, brightness and saturation",
  ],
  ["Schloss & Palmer (2011)", "10.3758/s13414-010-0027-0", "تناسق أزواج الألوان", "Harmony in color pairs"],
  [
    "Al-Rasheed (2015)",
    "10.3389/fpsyg.2015.00030",
    "تفضيلات اللون عبر الثقافات",
    "Color preferences across cultures",
  ],
  ["Witzel (2015)", "10.3389/fpsyg.2015.01840", "إعادة تحليل التفضيلات", "Reanalysis of preferences"],
];
export default async function Method({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  const sections = ar
    ? [
        [
          "كيف تتحوّل الصفة إلى لون؟",
          "لكل صفة أوزان لدرجات لونية وقيم للتشبّع والإضاءة. نضاعف وزن الصفة الأولى مرة ونصف، ونضيف نقطة لدرجة مرتبطة بالنشاط. يخفّ التشبّع وتنخفض الإضاءة عند اختيار المستوى الفاخر. هذه أوزان تصميمية قابلة للمراجعة.",
        ],
        [
          "لماذا ثلاث لوحات؟",
          "تجمع الأولى درجات متجاورة بإضاءات مختلفة، وتضيف الثانية لوناً بارزاً، وتبدأ الثالثة من درجة تبعد 60 درجة على الأقل. نستخدم OKLCH ونخفّض التشبّع عند الحاجة لعرض اللون ضمن sRGB. تستطيع تجربة تناسقات أخرى في المحرّر.",
        ],
        [
          "حدود ارتباط اللون بالمشاعر",
          "سألت دراسات الارتباط عن أسماء الألوان، لا عن العيّنات التي تراها هنا. الارتباط الذهني لا يضمن شعوراً أو قرار شراء. نستخدم «يرتبط غالباً» مع ارتباطات وردت في الدراسات، و«يُستخدم عادةً» للأعراف التصميمية مثل الأزرق للثقة. توصيات المولّد اجتهاد تصميمي.",
        ],
        [
          "كيف أقيّم النتيجة؟",
          "جرّب الألوان على الشعار والعبوة والموقع مع جمهورك. تختلف التفضيلات بحسب السياق، ولا نفترضها بناءً على الجنس أو السوق. يقارن الفاحص الإضاءة النسبية لكل زوج وفق WCAG 2.x، دون تعديل اختياراتك.",
        ],
      ]
    : [
        [
          "From traits to hues",
          "Each trait contributes hue scores, chroma and lightness. The first carries one and a half times the weight. Industry adds one point to a hue. Premium shifts the result darker and softer. These weights reflect design judgment.",
        ],
        [
          "Why three palettes?",
          "The first varies lightness across neighboring hues. The second adds an accent. The third starts at least 60 degrees away. We use OKLCH and reduce chroma to fit sRGB. The editor offers other harmonies to explore.",
        ],
        [
          "What the research measures",
          "The association studies asked about color words, not these specific swatches. A mental association cannot guarantee a feeling or purchase. We use “often linked” for reported associations and “commonly used” for conventions such as blue for trust. The palette weights are design choices.",
        ],
        [
          "Evaluating the result",
          "Try the palette on real packaging, logos and screens with your audience. Context matters, so the tool makes no assumptions based on gender or market. It checks relative luminance for every pair using WCAG 2.x without changing your colors.",
        ],
      ];
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="mk-h2">{title[lang]}</h1>
      <p className="mk-lead mt-5">{intro[lang]}</p>
      {sections.map(([heading, body]) => (
        <section key={heading} className="mt-10">
          <h2 className="mk-h3">{heading}</h2>
          <p className="mk-body mt-3 text-[var(--text-muted)]">{body}</p>
        </section>
      ))}
      <h2 className="mk-h3 mt-12">{ar ? "المصادر" : "Sources"}</h2>
      <ul className="mb-10 mt-4 divide-y divide-[var(--hairline)]">
        {studies.map(([name, doi, arabic, english]) => (
          <li key={doi}>
            <a
              href={"https://doi.org/" + doi}
              className="flex flex-wrap justify-between gap-2 py-4 hover:text-[var(--accent-text)]"
            >
              <span>{ar ? arabic : english}</span>
              <bdi dir="ltr">{name}</bdi>
            </a>
          </li>
        ))}
      </ul>
      <Button
        cta={{ href: "/tools/colors", label: ar ? "افتح مولّد الألوان" : "Open color generator" }}
        locale={lang}
      />
    </article>
  );
}

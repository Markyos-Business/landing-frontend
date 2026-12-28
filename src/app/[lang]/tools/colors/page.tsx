import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { brandTitle, pageMetadata, pageUrl } from "@/lib/seo";
import { Button } from "@/components/ui";
import { JsonLd } from "@/components/public/seo/JsonLd";
import { ColorTool } from "@/components/tools/colors/ColorTool";
import "./colors.css";

const path = "/tools/colors";
const shareImage = (locale: Locale) => `/brand/colors-${locale}.png`;
type Props = { params: Promise<{ lang: string }> };
function copy(locale: Locale) {
  return locale === "ar"
    ? {
        title: "مولّد لوحات الألوان",
        searchTitle: "مولّد لوحات ألوان مجاني للهوية البصرية",
        description:
          "صمّم لوحة ألوان متناسقة لهوية علامتك التجارية حسب نشاطك وصفاتك. قارن ثلاث لوحات، وافحص تباين النص، وانسخ أكواد HEX وRGB أو نزّل اللوحة مجانًا دون تسجيل.",
        faq: [
          [
            "كيف أختار ألوان علامتي؟",
            "ابدأ بالصفة الأهم وأضف صفتين إذا احتجت. قارن اللوحات الثلاث، وجرّب أفتح لون وأغمقه مع نص حقيقي. ثبّت الألوان المناسبة بالقفل ثم جرّب بدائل للبقية.",
          ],
          [
            "كيف أنسّق الألوان مع لون شعاري؟",
            "افتح أي لوحة، واضغط على كود اللون الذي تريد استبداله. أدخل كود HEX لشعارك ثم اضغط «تم» وثبّت اللون بالقفل. جرّب التناسق المتجاور لدرجات قريبة أو المتكامل لإبراز لون مقابل.",
          ],
          [
            "كم لونًا أقدر أضيف للوحة؟",
            "تبدأ كل لوحة بخمسة ألوان. استخدم زر الإضافة بين لونين للحصول على درجة وسطية، أو أضف لونًا في نهاية اللوحة. يمكنك ترتيب الألوان بالسحب والاحتفاظ بلونين إلى عشرة ألوان.",
          ],
          [
            "كيف أنسخ أكواد الألوان أو أحفظ اللوحة؟",
            "اختر HEX أو RGB أو HSL أو OKLCH من أعلى المحرّر، ثم انسخ اللون المطلوب. من «تصدير» يمكنك نسخ أكواد اللوحة كاملة أو متغيّرات CSS بدرجاتها، أو تنزيل صورة PNG، أو حفظ ملف PDF من نافذة الطباعة.",
          ],
          [
            "وش معنى كل لون؟",
            "قد ترتبط أسماء الألوان بمشاعر مختلفة حسب التجربة والسياق. مثلاً، يرتبط الأحمر بالحب والغضب معاً. واستخدام الأزرق للتعبير عن الثقة شائع في التصميم. اختبر تنسيق ألوان الهوية في تطبيقاتها الفعلية.",
          ],
          [
            "كيف أعرف إن النص مقروء؟",
            "ابحث في فاحص التباين عن نسبة 4.5:1 على الأقل للنص العادي، أو 3:1 للنص الكبير. راجع حجم الخط ووزنه على الشاشة أيضاً.",
          ],
          [
            "هل تُحفظ لوحتي؟",
            "تعمل الأداة داخل متصفّحك. انسخ الألوان أو نزّل اللوحة قبل تحديث الصفحة أو مغادرتها.",
          ],
        ],
      }
    : {
        title: "Brand color palette generator",
        searchTitle: "Free Color Palette Generator for Brands",
        description:
          "Generate three color palettes from your brand traits and industry. Check contrast, copy HEX or RGB codes, and export CSS or PNG for free. No sign-up needed.",
        faq: [
          [
            "How do I choose brand colors?",
            "Start with your most important trait. Compare the three palettes and try the lightest and darkest colors with real copy. Lock the colors you like and regenerate the rest.",
          ],
          [
            "How do I match a palette to my logo color?",
            "Open a palette and click a color code. Enter your logo’s HEX code, select Done, then lock the color. Try Analogous for nearby hues or Complementary for a contrasting accent.",
          ],
          [
            "How many colors can I use?",
            "Each palette starts with five colors. Use the plus sign between two swatches to blend them, or add a color at the end. Drag to reorder and keep between two and ten colors.",
          ],
          [
            "How do I copy color codes or download my palette?",
            "Choose HEX, RGB, HSL or OKLCH in the editor and copy a single color. Open Export to copy the full palette or CSS variables with shades, download a PNG, or save a PDF through the print dialog.",
          ],
          [
            "What does each color mean?",
            "Color associations depend on context and experience. Red can suggest both love and anger. Blue is a common design choice for trust. Test your palette where people will see it.",
          ],
          [
            "How do I check text contrast?",
            "Look for at least 4.5:1 for normal text or 3:1 for large text in the contrast checker. Also check type size and weight on screen.",
          ],
          [
            "Is my palette saved?",
            "All color calculations run in your browser. Copy or download the palette before refreshing or leaving this page.",
          ],
        ],
      };
}
export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { searchTitle, description } = copy(lang);
  return pageMetadata({
    locale: lang,
    path,
    title: brandTitle(lang, searchTitle),
    description,
    ogImage: shareImage(lang),
  });
}
export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar",
    url = pageUrl(lang, path),
    { title, description, faq } = copy(lang);
  return (
    <div className="ct-page">
      <JsonLd
        graph={[
          {
            "@type": "WebApplication",
            "@id": `${url}#generator`,
            isAccessibleForFree: true,
            publisher: {
              "@id": `${pageUrl("ar")}#organization`,
              "@type": "Organization",
              name: "Markyos",
              url: pageUrl("ar"),
            },
            image: pageUrl("ar", shareImage(lang)),
            featureList: ar
              ? [
                  "توليد لوحات حسب صفات العلامة",
                  "فحص تباين الألوان",
                  "نسخ أكواد HEX وRGB وHSL وOKLCH",
                  "تصدير CSS وPNG وطباعة PDF",
                ]
              : [
                  "Brand color palette generation",
                  "Color contrast checker",
                  "HEX, RGB, HSL and OKLCH codes",
                  "CSS, PNG and PDF export",
                ],
            name: title,
            description,
            url,
            inLanguage: lang,
            applicationCategory: "DesignApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: ar ? "الرئيسية" : "Home", item: pageUrl(lang) },
              { "@type": "ListItem", position: 2, name: title, item: url },
            ],
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            about: { "@id": `${url}#generator` },
            inLanguage: lang,
            mainEntity: faq.map(([name, text]) => ({
              "@type": "Question",
              name,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          },
        ]}
      />
      <ColorTool title={title} locale={lang} url={new URL(new URL(url).pathname, "https://markyos.com").href}>
        <section id="faq" className="ct-faq">
          <h2 className="mk-h3">{ar ? "أسئلة شائعة" : "Frequently asked questions"}</h2>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <Button
            cta={{
              href: path + "/methodology",
              label: ar ? "المصادر وطريقة اختيار الألوان" : "Sources and methodology",
            }}
            variant="outline"
            locale={lang}
          />
        </section>
      </ColorTool>
    </div>
  );
}

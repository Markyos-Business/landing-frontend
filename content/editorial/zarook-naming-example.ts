import type { Locale } from "@/lib/i18n/locales";

const namingExamples = {
  ar: {
    oldDescriptiveName: /«مدارس الريادة» \/ «Pioneer Schools»/,
    descriptiveExample: "اسم يصف ما يقدّمه النشاط مباشرة",
    oldArabicExample: "كلمة عربية بمعنى واضح",
    arabicExample: '«زاروك» (<bdi lang="en" dir="ltr">Zarook</bdi>) اسم قارب شراعي صغير وهوية توضيحية من ماركيوس.',
  },
  en: {
    oldDescriptiveName: /(?:"|&quot;|&#34;|&#x22;)Pioneer Schools(?:"|&quot;|&#34;|&#x22;)|Pioneer Schools/,
    descriptiveExample: "A name that states what the business sells",
    oldArabicExample: "An Arabic word with a clear meaning",
    arabicExample: 'Zarook (<bdi lang="ar" dir="rtl">زاروك</bdi>) is the name of a small sailing boat and a Markyos demo brand.',
  },
};

// Keep this correction scoped to the existing naming table until the CMS copy is updated.
export function withZarookNamingExample(body: unknown, locale: Locale): unknown {
  if (typeof body !== "string") return body;
  const copy = namingExamples[locale];

  return body.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (table) => {
    if (!copy.oldDescriptiveName.test(table)) return table;
    return table
      .replace(copy.oldDescriptiveName, copy.descriptiveExample)
      .replace(copy.oldArabicExample, copy.arabicExample);
  });
}

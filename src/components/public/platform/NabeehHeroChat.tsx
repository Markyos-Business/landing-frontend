import { zarookColors, zarookExample, zarookFoam } from "@/content/zarook";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/locales";
import { NabeehChatPanel, type NabeehTurn } from "../home/story/NabeehChatPanel";

function questions(ar: boolean): NabeehTurn[] {
  const t = (arabic: string, english: string) => ar ? arabic : english;
  return [
    {
      topic: t("سؤال ناقص", "Missing details"),
      question: t("وش ناقص في موجز زاروك؟", "What’s missing from Zarook’s brief?"),
      answer: t("السعر المتوقع للكوب.", "The expected price per cup."),
      detail: t("نعرف أن الجمهور طلاب الجامعة. اسأل العميل كم يتوقع أن يدفع الطالب مقابل كوبه اليومي.", "We know the audience is university students. Ask what a student should expect to pay for their daily cup."),
      source: t("استبيان الاكتشاف، القسم 2", "Discovery form"),
      excerpt: t("الجمهور: طلاب الجامعة. السعر المتوقع للكوب: لم يُذكر.", "Audience: university students. Expected price per cup: missing."),
      href: "/solutions/discovery",
      state: "asking",
    },
    {
      topic: t("تناقض في الإجابات", "Conflicting goals"),
      question: t("وين التناقض في موجز زاروك؟", "Where does Zarook’s brief contradict itself?"),
      answer: t("نعم، «فاخرة» ما تتفق مع «سعر يومي».", "“Luxury” conflicts with “an everyday price.”"),
      detail: t("اسأل العميل أيهما أهم وكم يتوقع أن يدفع الطالب للكوب.", "Ask which matters more and how much a student should expect to pay for a cup."),
      source: t("موجز الاكتشاف", "Discovery brief"),
      excerpt: t("«قهوة فاخرة لطلاب الجامعة، بسعر يومي».", "“Luxury coffee for university students, at an everyday price.”"),
      href: "/solutions/discovery",
      state: "asking",
    },
    {
      topic: t("صوت البراند", "Brand voice"),
      question: t("هل تناسب هذه الجملة صوتنا؟ «نفيدكم بأن طلبكم أصبح جاهزاً».", "Does “We hereby inform you that your order is ready” sound like us?"),
      answer: t("نبرة زاروك قريبة ومباشرة.", "Try “Your order is ready. Second window.”"),
      detail: t("عبارة «نفيدكم بأن» رسمية أكثر من اللازم. جرّب «طلبك جاهز. خذه من الشباك الثاني.»", "Zarook sounds warm and direct. The original sounds like a formal notice."),
      source: t("دليل الصوت، فحص النبرة", "Voice guide"),
      excerpt: t("نخاطب الضيف مثل ما نستقبله عند الباب. نستخدم جملًا قصيرة وكلمات يومية.", "Greet guests as you would at the door. Use short sentences and everyday language."),
      href: "/solutions/tone-checker",
      state: "listening",
    },
    {
      topic: t("ألوان البراند", "Brand colors"),
      question: t("ما اللون الأساسي في براندنا، ومتى أستخدمه؟", "What’s our main color and when do we use it?"),
      answer: t(`لون العبوات الأساسي هو «صباح» (${zarookColors[1].hex}).`, `The main packaging color is Morning (${zarookColors[1].hex}).`),
      detail: t(`استخدم «بن» (${zarookColors[0].hex}) للنصوص على خلفية «رغوة» (${zarookFoam}).`, `Use Coffee (${zarookColors[0].hex}) for text on Foam (${zarookFoam}).`),
      source: t("مركز البراند، صفحة الألوان", "Brand color guide"),
      excerpt: t("«صباح» للعبوات، و«بن» للكتابة، و«رغوة» للخلفيات الهادئة.", "Morning leads on packs, Coffee is for lettering, and Foam is for quiet backgrounds."),
      href: "/platform/visual-identity",
      state: "listening",
    },
    {
      topic: t("لا أعرف", "Unknowns"),
      question: t("كم ميزانية حملة الربع القادم؟", "What’s our campaign budget for next quarter?"),
      answer: t("ما لقيتها في المركز، فما أبي أخمّن.", "There’s no approved budget in this project."),
      detail: t("تبي أسجّلها كسؤال مفتوح في الاستراتيجية حتى نرجع لها؟", "Keep it as an open question until the client confirms the amount."),
      href: "/platform/strategy-hub",
      state: "flagging",
    },
  ];
}

export function NabeehHeroChat({ locale, children }: { locale: Locale; children: ReactNode }) {
  const turns = questions(locale === "ar").map(turn => ({
    ...turn,
    caption: zarookExample[locale],
  }));

  return (
    <NabeehChatPanel
      locale={locale}
      label={locale === "ar" ? "جرّب سؤالًا عن زاروك" : "Ask about Zarook"}
      turns={turns}
      inlineTopics
    >
      {children}
    </NabeehChatPanel>
  );
}

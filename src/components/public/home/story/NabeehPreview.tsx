import type { ReactNode } from "react";
import { Button, type NabeehState } from "@/components/ui";
import { NabeehChatPanel } from "./NabeehChatPanel";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/lib/i18n/locales";

type Copy = HomeCopy["nabeeh"];
type Exchange = [question: string, answer: string, detail: string];

function conversations(ar: boolean, voice: Copy["voiceCard"]) {
  const examples: Record<string, [Exchange, Exchange]> = {
    "/solutions/discovery": ar ? [
      ["وش ناقص في موجز زاروك؟", "السعر المتوقع للكوب.", "كتب العميل «قهوة فاخرة» لطالب يشتريها كل صباح. نعرف من يشتري، ولا نعرف كم يدفع."],
      ["وش أسأل العميل؟", "خلّ السؤال عن تجربة حقيقية.", "«آخر مرة اشترى فيها طالب قهوة قبل محاضرته، كم دفع؟ وش اللي خلّاه يختارها؟»"],
    ] : [
      ["What’s missing from Zarook’s brief?", "The price of a daily cup.", "The client wants premium coffee that students buy every morning. We know who it’s for, but not what they can spend each day."],
      ["What should I ask the client?", "Ask about a real purchase.", "“Think of the last time a student bought coffee before class. What did they pay, and why did they choose it?”"],
    ],
    "/platform/strategy-hub": ar ? [
      ["مين نخاطب في حملة بداية الفصل؟", "طلاب الجامعة، قبل أول محاضرة.", "التموضع المعتمد: قهوة يومية بسعر الطالب. ابدأ بالسعر والسرعة، واترك الفخامة."],
      ["اكتب لي جملة الإعلان.", "مسودة للمراجعة", "قهوتك بسعر الطالب، جاهزة قبل أول محاضرة."],
    ] : [
      ["What’s this page for, and what’s here so far?", "The strategy page", "This is where positioning, messaging and direction live. Zarook is still in discovery and has no approved strategy yet."],
      ["Draft a positioning statement from the brief.", "Draft for review", "Zarook brings specialty coffee to university students who want café quality in the few minutes before class."],
    ],
    "/solutions/guideline-sites": ar ? [
      ["أي شعار أحط على الكوب الأخضر؟", "الشعار الأبيض.", "دليلك يوصي به على الخلفيات الداكنة، حتى يبقى الاسم واضحاً."],
      ["وش أرسل للمطبعة؟", "شارك قسم الشعارات من الدليل.", "وجّه المطبعة إلى النسخة المعكوسة واطلب عيّنة على لون الكوب قبل اعتماد الكمية."],
    ] : [
      ["Which logo goes on the dark green cup?", "Use the white logo.", "The guide recommends the reversed version on dark backgrounds so the name stays legible."],
      ["What should I send the printer?", "Share the logo section of the guide.", "Point them to the reversed artwork and ask for a proof on the actual cup colour before the full run."],
    ],
    "/platform/mcp": ar ? [
      ["وش يعرف ChatGPT عن زاروك بعد الربط؟", "النبرة والمصطلحات المعتمدة.", "تطلب منه وصفاً بالإنجليزية، فيكتب الاسم Zarook كما هو في دليلك."],
      ["هل يقدر يعدّل الدليل؟", "ليس من تلقاء نفسه.", "يقترح تعديلات على الاستراتيجية، وتنتظر في المسودات حتى توافق. أما الاسم المعتمد فتغيّره أنت داخل ماركيوس."],
    ] : [
      ["What can my writing assistant read?", "Approved terms and voice guidelines.", "For example, it can look up the approved English spelling, Zarook, while drafting a product description."],
      ["Can it change the name in the guide?", "Not by itself.", "It can suggest Strategy changes, which wait in Drafts until you approve them. You update the approved name inside Markyos."],
    ],
    "/solutions/tone-checker": ar ? [
      [voice.title + " " + voice.beforeText, "«قريب» لا تحدد موعداً.", "زاروك تعتذر مباشرة وتذكر الموعد. إن تأكد التوصيل غداً، فاكتب اليوم في الرد."],
      ["عدّل الرد، التوصيل بكرة.", voice.afterText, "بدأنا بالاعتذار وحدّدنا موعد التوصيل. الحين العميل يعرف متى ينتظر طلبه."],
    ] : [
      [voice.title + " " + voice.beforeText, "The delivery date is missing.", "Zarook’s guide asks for a direct apology and a clear date. If delivery is confirmed for tomorrow, say so."],
      ["Rewrite it. Delivery is confirmed for tomorrow.", voice.afterText, "A short apology acknowledges the delay and the customer knows when to expect the order."],
    ],
    "/solutions/brand-hub": ar ? [
      ["كيف أوصف زاروك لزميل جديد؟", "قهوة يومية لطلاب الجامعة.", "نتكلم معهم بلغة قريبة، ونبدأ بالسعر وسرعة الطلب بين المحاضرات."],
      ["عطني مثال لمنشور صباحي.", "محاضرتك بعد شوي؟", "اطلب قهوتك من زاروك وأنت في الطريق، وخذها قبل أول محاضرة."],
    ] : [
      ["How should I describe Zarook to a new teammate?", "Specialty coffee for student life.", "Speak to university students in everyday language. Focus on good coffee that’s easy to pick up between classes."],
      ["Give me an example morning post.", "Class starts soon?", "Order your Zarook coffee on the way and pick it up before your first lecture."],
    ],
  };
  return examples;
}

export function NabeehPreview({ copy, locale, children }: { copy: Copy; locale: Locale; children: ReactNode }) {
  const threads = conversations(locale === "ar", copy.voiceCard);
  const states: NabeehState[] = ["asking", "listening", "resting", "listening", "flagging", "resting"];
  const turns = copy.rows.map((row, i) => {
    const [question, answer, detail] = threads[row.href][0];
    return {
      question, answer, detail, href: row.href, topic: row.name, source: row.name,
      badge: row.companies ? copy.companiesTag : undefined, caption: row.does,
      state: states[i],
    };
  });
  return (
    <NabeehChatPanel locale={locale} label={copy.listLabel} turns={turns}
      action={<Button className="mt-5" cta={copy.link} locale={locale} variant="solid" />}>
      {children}
    </NabeehChatPanel>
  );
}

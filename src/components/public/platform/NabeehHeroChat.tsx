import type { ReactNode } from "react";
import type { NabeehState } from "@/components/ui";
import { NabeehChatPanel } from "../home/story/NabeehChatPanel";
import type { Locale } from "@/lib/i18n/locales";

type Turn = {
  topic: string;
  question: string;
  answer: string;
  detail: string;
  href: string;
  source: string;
  state: NabeehState;
};

type ChatCopy = {
  project: string;
  pick: string;
  turns: Turn[];
};

const CHAT: Record<Locale, ChatCopy> = {
  ar: {
    project: "مقهى نجد، الاستراتيجية",
    pick: "اختر سؤالاً",
    turns: [
      {
        topic: "تناقض في الإجابات",
        question: "عميلي كاتب في الاستبيان إنه يبي خدمة سريعة، وفي المكالمة قال يبي جلسات مسائية هادئة. أي واحد أعتمد؟",
        answer: "ممكن تجمع بين الاثنين في وقتين مختلفين.",
        detail: "اسأله أولاً «لو نجحت فترة واحدة فقط، أيهما تختار؟» إجابته تساعدك تحدّد التموضع.",
        href: "/solutions/discovery",
        source: "استبيان الاكتشاف، ومكالمة 20 ديسمبر",
        state: "asking",
      },
      {
        topic: "صوت البراند",
        question: "هل تناسب هذه الجملة صوتنا؟ «نفيدكم بأن طلبكم أصبح جاهزاً».",
        answer: "نبرة مقهى نجد قريبة ومباشرة.",
        detail: "عبارة «نفيدكم بأن» رسمية أكثر من اللازم. جرّب «قهوتك جاهزة، حيّاك».",
        href: "/solutions/tone-checker",
        source: "دليل الصوت، فحص النبرة",
        state: "listening",
      },
      {
        topic: "سؤال ناقص",
        question: "عميلي ما جاوب عن جمهوره المستهدف. أكمل التصميم بدونه؟",
        answer: "لا أنصح.",
        detail: "هذا أهم سؤال ناقص قبل التصميم. جهّزت لك صياغة قصيرة تعيدها له، ونفتح الاستراتيجية حين يجيب.",
        href: "/solutions/discovery",
        source: "استبيان الاكتشاف، القسم 2",
        state: "asking",
      },
      {
        topic: "ألوان البراند",
        question: "ما اللون الأساسي في براندنا، ومتى أستخدمه؟",
        answer: "اللون الأساسي هو «حبر نجد».",
        detail: "استخدمه للنصوص على خلفية فاتحة مثل «ورق أبيض نقي»، وتلقى قيمته في صفحة الألوان.",
        href: "/platform/visual-identity",
        source: "مركز البراند، صفحة الألوان",
        state: "listening",
      },
      {
        topic: "لا أعرف",
        question: "كم ميزانية حملة الربع القادم؟",
        answer: "ما لقيتها في المركز، فما أبي أخمّن.",
        detail: "تبي أسجّلها كسؤال مفتوح في الاستراتيجية حتى نرجع لها؟",
        href: "/platform/strategy-hub",
        source: "",
        state: "flagging",
      },
    ],
  },
  en: {
    project: "Nakhla project · Strategy",
    pick: "Pick a question",
    turns: [
      {
        topic: "A contradiction",
        question: "My client wants a premium brand, and their audience is university students. What do I do?",
        answer: "That tension is worth stopping on.",
        detail: "Ask: the student you have in mind, how much do they spend on a coffee? Their answer sets how premium it can be.",
        href: "/solutions/discovery",
        source: "Discovery form, section 3",
        state: "asking",
      },
      {
        topic: "Brand voice",
        question: "Does this line fit our voice? “We deliver the best integrated solutions.”",
        answer: "It scores 42 out of 100.",
        detail: "Your brand writes short, direct lines, and “solutions” is not in your approved vocabulary. Try: “We design what fits you.”",
        href: "/solutions/tone-checker",
        source: "Voice guide, tone check",
        state: "listening",
      },
      {
        topic: "A missing answer",
        question: "My client never answered who the audience is. Can I design without it?",
        answer: "I would not.",
        detail: "It is the most important gap before design. I drafted a short reply you can send back, and we open the strategy once they answer.",
        href: "/solutions/discovery",
        source: "Discovery form, section 2",
        state: "asking",
      },
      {
        topic: "Brand colours",
        question: "What is our main colour, and when do I use it?",
        answer: "Deep blue, for headings and buttons only.",
        detail: "Backgrounds stay white and light grey. Want me to open the colour page?",
        href: "/platform/visual-identity",
        source: "Brand hub, colour page",
        state: "listening",
      },
      {
        topic: "I don't know",
        question: "What is the budget for next quarter's campaign?",
        answer: "I can't find it in the hub, so I won't guess.",
        detail: "Want me to log it as an open question in the strategy so we come back to it?",
        href: "/platform/strategy-hub",
        source: "",
        state: "flagging",
      },
    ],
  },
};

export function NabeehHeroChat({ locale, children }: { locale: Locale; children: ReactNode }) {
  const copy = CHAT[locale];
  return (
    <NabeehChatPanel locale={locale} label={copy.pick}
      turns={copy.turns.map((turn, i) => ({
        ...turn,
        caption: locale === "ar"
          ? "مقهى نجد، " + ["الاستراتيجية", "نبرة الصوت", "الاكتشاف", "الهوية البصرية", "الاستراتيجية"][i]
          : copy.project,
      }))}>
      {children}
    </NabeehChatPanel>
  );
}

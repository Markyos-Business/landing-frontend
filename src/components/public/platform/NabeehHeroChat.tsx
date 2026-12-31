"use client";

import Link from "next/link";
import { useId, useRef, type ReactNode } from "react";
import { Icon, type NabeehState } from "@/components/ui";
import { AnimatedNabeeh } from "@/components/ui/brand/AnimatedNabeeh";
import { localeHref } from "@/lib/i18n/href";
import type { Locale } from "@/lib/i18n/locales";
import { PreviewTabs } from "../home/story/PreviewTabs";
import { useNabeehDemo } from "../home/story/useNabeehDemo";
import css from "./NabeehDemo.module.css";

type Turn = {
  topic: string;
  question: string;
  answer: string;
  detail: string;
  href: string;
  source?: string;
  excerpt?: string;
  state: NabeehState;
};

function questions(ar: boolean): Turn[] {
  const t = (arabic: string, english: string) => ar ? arabic : english;
  return [
    {
      topic: t("تناقض في الإجابات", "Conflicting goals"),
      question: t("عميلي كاتب في الاستبيان إنه يبي خدمة سريعة، وفي المكالمة قال يبي جلسات مسائية هادئة. أي واحد أعتمد؟", "The client wants fast service and quiet seating. Which comes first?"),
      answer: t("ممكن تجمع بين الاثنين في وقتين مختلفين.", "Give mornings and evenings different roles."),
      detail: t("اسأله أولاً «لو نجحت فترة واحدة فقط، أيهما تختار؟» إجابته تساعدك تحدّد التموضع.", "Offer quick pickup in the morning and quiet tables at night. Ask the client which shift matters most."),
      source: t("استبيان الاكتشاف، ومكالمة 20 ديسمبر", "Brief and call notes"),
      excerpt: t("في الاستبيان «أستلم قهوتي بسرعة قبل الدوام». وفي المكالمة «أبي مكان هادئ أجلس فيه بعد العمل».", "The brief calls for quick coffee before work. The call notes describe a quiet place to sit after work."),
      href: "/solutions/discovery",
      state: "asking",
    },
    {
      topic: t("صوت البراند", "Brand voice"),
      question: t("هل تناسب هذه الجملة صوتنا؟ «نفيدكم بأن طلبكم أصبح جاهزاً».", "Does “We hereby inform you that your order is ready” sound like us?"),
      answer: t("نبرة مقهى نجد قريبة ومباشرة.", "Try “Your coffee’s ready. Come on in!”"),
      detail: t("عبارة «نفيدكم بأن» رسمية أكثر من اللازم. جرّب «قهوتك جاهزة، حيّاك».", "Najd Café sounds warm and direct. The original sounds like a formal notice."),
      source: t("دليل الصوت، فحص النبرة", "Voice guide"),
      excerpt: t("نخاطب الضيف مثل ما نستقبله عند الباب. نستخدم جملًا قصيرة وكلمات يومية.", "Greet guests as you would at the door. Use short sentences and everyday language."),
      href: "/solutions/tone-checker",
      state: "listening",
    },
    {
      topic: t("سؤال ناقص", "Missing details"),
      question: t("عميلي ما جاوب عن جمهوره المستهدف. أكمل التصميم بدونه؟", "Can we start designing without a defined audience?"),
      answer: t("لا أنصح.", "Start by asking about one customer."),
      detail: t("هذا أهم سؤال ناقص قبل التصميم. جهّزت لك صياغة قصيرة تعيدها له، ونفتح الاستراتيجية حين يجيب.", "“Who bought coffee this morning? What made them choose you?” That gives you a concrete starting point."),
      source: t("استبيان الاكتشاف، القسم 2", "Discovery form"),
      excerpt: t("ترك العميل سؤال «من نريد أن يعود إلى المقهى كل يوم؟» بلا إجابة.", "The client left “Who do we want to see every day?” unanswered."),
      href: "/solutions/discovery",
      state: "asking",
    },
    {
      topic: t("ألوان البراند", "Brand colors"),
      question: t("ما اللون الأساسي في براندنا، ومتى أستخدمه؟", "What’s our main color and when do we use it?"),
      answer: t("اللون الأساسي هو «حبر نجد».", "Your main color is Najd Ink."),
      detail: t("استخدمه للنصوص على خلفية فاتحة مثل «ورق أبيض نقي»، وتلقى قيمته في صفحة الألوان.", "Use it for headings and body text on Paper White."),
      source: t("مركز البراند، صفحة الألوان", "Brand color guide"),
      excerpt: t("الألوان الأساسية للمقهى هي حبر نجد للنص وورق أبيض للخلفيات.", "The café’s core palette pairs Najd Ink text with Paper White backgrounds."),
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
  const ar = locale === "ar";
  const id = useId();
  const scene = useRef<HTMLDivElement>(null);
  const turns = questions(ar);
  const { active, thinking, select } = useNabeehDemo();
  const turn = turns[active];
  const next = () => select((active + 1) % turns.length);
  const prompt = ar ? "جرّب سؤالًا عن مقهى نجد" : "Ask about Najd Café";
  const another = ar ? "سؤال آخر" : "Next question";
  return (
    <div className={css.hero} data-preview>
      <div>
        {children}
        <div className={css.chooser} onClick={event => {
          if (event.detail && (event.target as HTMLElement).closest("button") && matchMedia("(max-width: 980px)").matches) {
            scene.current?.scrollIntoView({ block: "nearest" });
          }
        }}>
          <strong>{prompt}</strong>
          <PreviewTabs label={prompt} locale={locale} id={id} active={active} select={select}
            className={css.topics} items={turns.map(turn => turn.topic)} />
        </div>
      </div>
      <div className={css.scene} ref={scene}>
        <AnimatedNabeeh className={css.face} locale={locale} state={thinking ? "thinking" : turn.state}
          label={ar ? "اسأل نبيه سؤالًا آخر" : "Ask Nabeeh another question"} onNext={next} />
        <div className={css.paper} role="tabpanel" id={id} aria-labelledby={id + "-" + active}>
          <div className={css.meta}>
            <span>{ar ? "مقهى نجد · مثال تفاعلي" : "Najd Café · Interactive demo"}</span>
            <button type="button" onClick={next}>{another}<Icon name="history" size={17} /></button>
          </div>
          <div aria-live="polite" aria-atomic="true" aria-busy={thinking}>
            <p className={css.question}>{turn.question}</p>
            {thinking ? <p className={css.wait}>{ar ? "نبيه يراجع المشروع…" : "Nabeeh is checking the project…"}</p> :
              <div className={css.answer} key={active}>
                <strong>{turn.answer}</strong>
                <p>{turn.detail}</p>
                {turn.source && <details>
                  <summary><Icon name="book" size={18} />{turn.source}<Icon name="chevron" size={13} /></summary>
                  <p>{turn.excerpt}</p>
                </details>}
              </div>}
          </div>
          <div className={css.meta}>
            <Link href={localeHref(locale, turn.href)} className="mk-text-action">
              {ar ? "استكشف الميزة" : "Explore feature"}
            </Link>
            <button type="button" onClick={() => select(active)}>{ar ? "إعادة السؤال" : "Replay"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

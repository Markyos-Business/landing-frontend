"use client";

import { zarookColors, zarookExample, zarookFoam } from "@/content/zarook";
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
      question: t("زاروك كاتب في الموجز «قهوة فاخرة لطلاب الجامعة، بسعر يومي». فيه تناقض؟", "Zarook’s brief says “Luxury coffee for university students, at an everyday price.” Does it conflict?"),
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
  const ar = locale === "ar";
  const id = useId();
  const scene = useRef<HTMLDivElement>(null);
  const turns = questions(ar);
  const { active, thinking, select } = useNabeehDemo();
  const turn = turns[active];
  const next = () => select((active + 1) % turns.length);
  const prompt = ar ? "جرّب سؤالًا عن زاروك" : "Ask about Zarook";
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
            <span>{zarookExample[locale]}</span>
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

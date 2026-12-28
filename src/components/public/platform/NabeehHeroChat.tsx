"use client";

import { useEffect, useId, useState, useSyncExternalStore, type ReactNode } from "react";
import type { NabeehMood } from "@/components/ui";
import { NabeehChatPanel, NabeehExchange } from "../home/story/NabeehChatPanel";
import css from "../home/story/NabeehPreview.module.css";
import type { Locale } from "@/lib/i18n/locales";

/*
 * The Nabeeh hero's chat card.
 *
 * A short conversation that keeps turning over: a question appears, Nabeeh
 * thinks for a moment, the answer arrives word by word with its source, the
 * pair rests, and the next question replaces it. The topics beside the thread are
 * the same questions as a picker, so a visitor can jump to the one they care
 * about; hovering or focusing the card pauses the loop so nothing moves while
 * it is being read.
 *
 * Layout never shifts. Every pair sits in one grid cell, so the card is as tall
 * as the longest pair, and the words not yet revealed are `visibility: hidden`
 * rather than absent. The server renders the first pair complete, so the page
 * is whole without JavaScript and under reduced motion.
 */

type Turn = {
  topic: string;
  question: string;
  answer: string;
  detail: string;
  href: string;
  source: string;
  mood: NabeehMood;
};

type ChatCopy = {
  project: string;
  from: { you: string; nabeeh: string };
  sourceLabel: string;
  pick: string;
  turns: Turn[];
};

const CHAT: Record<Locale, ChatCopy> = {
  ar: {
    project: "مقهى نجد · الاستراتيجية",
    from: { you: "أنت", nabeeh: "المساعد نبيه" },
    sourceLabel: "المصدر",
    pick: "اختر سؤالاً",
    turns: [
      {
        topic: "تناقض في الإجابات",
        question: "عميلي كاتب في الاستبيان إنه يبي خدمة سريعة، وفي المكالمة قال يبي جلسات مسائية هادئة. أي واحد أعتمد؟",
        answer: "ممكن تجمع بين الاثنين في وقتين مختلفين.",
        detail: "اسأله أولاً «لو نجحت فترة واحدة فقط، أيهما تختار؟» إجابته تساعدك تحدّد التموضع.",
        href: "/solutions/discovery",
        source: "استبيان الاكتشاف، ومكالمة 20 ديسمبر",
        mood: "asking",
      },
      {
        topic: "صوت البراند",
        question: "هل تناسب هذه الجملة صوتنا؟ «نفيدكم بأن طلبكم أصبح جاهزاً».",
        answer: "نبرة مقهى نجد قريبة ومباشرة.",
        detail: "عبارة «نفيدكم بأن» رسمية أكثر من اللازم. جرّب «قهوتك جاهزة، حيّاك».",
        href: "/solutions/tone-checker",
        source: "دليل الصوت، فحص النبرة",
        mood: "showing",
      },
      {
        topic: "سؤال ناقص",
        question: "عميلي ما جاوب عن جمهوره المستهدف. أكمل التصميم بدونه؟",
        answer: "لا أنصح.",
        detail: "هذا أهم سؤال ناقص قبل التصميم. جهّزت لك صياغة قصيرة تعيدها له، ونفتح الاستراتيجية حين يجيب.",
        href: "/solutions/discovery",
        source: "استبيان الاكتشاف، القسم 2",
        mood: "attentive",
      },
      {
        topic: "ألوان البراند",
        question: "ما اللون الأساسي في براندنا، ومتى أستخدمه؟",
        answer: "اللون الأساسي هو «حبر نجد».",
        detail: "استخدمه للنصوص على خلفية فاتحة مثل «ورق أبيض نقي»، وتلقى قيمته في صفحة الألوان.",
        href: "/platform/visual-identity",
        source: "مركز البراند، صفحة الألوان",
        mood: "showing",
      },
      {
        topic: "لا أعرف",
        question: "كم ميزانية حملة الربع القادم؟",
        answer: "ما لقيتها في المركز، فما أبي أخمّن.",
        detail: "تبي أسجّلها كسؤال مفتوح في الاستراتيجية حتى نرجع لها؟",
        href: "/platform/strategy-hub",
        source: "",
        mood: "respecting",
      },
    ],
  },
  en: {
    project: "Nakhla project · Strategy",
    from: { you: "You", nabeeh: "Nabeeh" },
    sourceLabel: "Source",
    pick: "Pick a question",
    turns: [
      {
        topic: "A contradiction",
        question: "My client wants a premium brand, and their audience is university students. What do I do?",
        answer: "That tension is worth stopping on.",
        detail: "Ask: the student you have in mind, how much do they spend on a coffee? Their answer sets how premium it can be.",
        href: "/solutions/discovery",
        source: "Discovery form, section 3",
        mood: "asking",
      },
      {
        topic: "Brand voice",
        question: "Does this line fit our voice? “We deliver the best integrated solutions.”",
        answer: "It scores 42 out of 100.",
        detail: "Your brand writes short, direct lines, and “solutions” is not in your approved vocabulary. Try: “We design what fits you.”",
        href: "/solutions/tone-checker",
        source: "Voice guide, tone check",
        mood: "showing",
      },
      {
        topic: "A missing answer",
        question: "My client never answered who the audience is. Can I design without it?",
        answer: "I would not.",
        detail: "It is the most important gap before design. I drafted a short reply you can send back, and we open the strategy once they answer.",
        href: "/solutions/discovery",
        source: "Discovery form, section 2",
        mood: "attentive",
      },
      {
        topic: "Brand colours",
        question: "What is our main colour, and when do I use it?",
        answer: "Deep blue, for headings and buttons only.",
        detail: "Backgrounds stay white and light grey. Want me to open the colour page?",
        href: "/platform/visual-identity",
        source: "Brand hub, colour page",
        mood: "showing",
      },
      {
        topic: "I don't know",
        question: "What is the budget for next quarter's campaign?",
        answer: "I can't find it in the hub, so I won't guess.",
        detail: "Want me to log it as an open question in the strategy so we come back to it?",
        href: "/platform/strategy-hub",
        source: "",
        mood: "respecting",
      },
    ],
  },
};

/* Timings in ms. The pair rests long enough to be read, not so long it stalls. */
const T_QUESTION = 750;
const T_THINKING = 1150;
const T_WORD = 62;
const T_REST = 4600;

type Phase = "question" | "thinking" | "answer" | "rest";

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const reducedNow = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const reducedOnServer = () => true;

const wordsOf = (text: string) => text.split(" ");

function typedText(text: string, shown: number) {
  const words = wordsOf(text);
  const count = Math.max(0, Math.min(shown, words.length));
  return (
    <>
      {words.slice(0, count).join(" ")}
      {count < words.length && <span className="invisible">{` ${words.slice(count).join(" ")}`}</span>}
    </>
  );
}

export function NabeehHeroChat({ locale, children }: { locale: Locale; children: ReactNode }) {
  const copy = CHAT[locale];
  const reduced = useSyncExternalStore(subscribeReduced, reducedNow, reducedOnServer);

  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<Phase>("rest");
  const [shown, setShown] = useState(Number.POSITIVE_INFINITY);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const turn = copy.turns[active] ?? copy.turns[0];
  const total = wordsOf(turn.answer).length + wordsOf(turn.detail).length;
  const running = !reduced && !hovered && !focused;

  useEffect(() => {
    if (!running) return;
    let id: ReturnType<typeof setTimeout>;
    if (phase === "question") {
      id = setTimeout(() => setPhase("thinking"), T_QUESTION);
    } else if (phase === "thinking") {
      id = setTimeout(() => {
        setShown(0);
        setPhase("answer");
      }, T_THINKING);
    } else if (phase === "answer") {
      id = setTimeout(() => {
        if (shown + 1 >= total) {
          setShown(Number.POSITIVE_INFINITY);
          setPhase("rest");
        } else {
          setShown(shown + 1);
        }
      }, T_WORD);
    } else {
      id = setTimeout(() => {
        setActive((active + 1) % copy.turns.length);
        setShown(0);
        setPhase("question");
      }, T_REST);
    }
    return () => clearTimeout(id);
  }, [running, phase, shown, total, active, copy.turns.length]);

  /* Show the whole pair at once. Used when a visitor picks a question or rests
     the pointer on the card: they asked to read, so nothing is left half typed. */
  const settle = () => {
    setShown(Number.POSITIVE_INFINITY);
    setPhase("rest");
  };

  const pick = (index: number) => {
    setActive(index);
    settle();
  };

  const mood: NabeehMood = phase === "thinking" || phase === "question" ? "thinking" : turn.mood;
  const dir = locale === "ar" ? "rtl" : "ltr";

  const panel = useId();
  const next = (active + 1) % copy.turns.length;

  return (
    <div
      className="mk-sh-grid mk-nabeeh-preview"
      dir={dir}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          setHovered(true);
          settle();
        }
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => {
        setFocused(true);
        settle();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div>
        {children}
        <div role="group" aria-label={copy.pick} className={css.options}>
          {copy.turns.map((t, i) => (
            <button
              key={t.topic}
              type="button"
              aria-controls={panel}
              aria-pressed={i === active}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") pick(i); }}
              onClick={() => pick(i)}
              className="mk-nabeeh-pick mk-bidi"
            >
              {t.topic}
            </button>
          ))}
        </div>
      </div>

      <NabeehChatPanel
        id={panel}
        locale={locale}
        mood={mood}
        caption={copy.project}
        href={turn.href}
        onReset={() => pick(0)}
        onPrompt={() => pick(next)}
        prompt={
          <span className="grid">
            {copy.turns.map((t, i) => (
              <span key={t.topic} className={`[grid-area:1/1] self-center ${next === i ? "" : "invisible"}`} aria-hidden={next !== i}>
                {t.question}
              </span>
            ))}
          </span>
        }
      >
        <div className={`${css.messages} mk-nabeeh-thread`} aria-live={running ? "off" : "polite"} aria-atomic="true">
          {copy.turns.map((t, i) => {
            const on = i === active;
            const state = on ? phase : "rest";
            const { answer: lead, detail } = t;
            const count = on ? shown : Infinity;
            return (
              <div
                key={t.topic}
                className="mk-nabeeh-turn"
                data-active={on}
                data-phase={state}
                aria-hidden={!on}
              >
                <NabeehExchange
                  question={<><span className="sr-only">{copy.from.you}: </span>{t.question}</>}
                  answer={<><span className="sr-only">{copy.from.nabeeh}: </span>{typedText(lead, count)}</>}
                  detail={typedText(detail, count - wordsOf(lead).length)}
                  source={t.source && <span><span className="sr-only">{copy.sourceLabel}: </span>{t.source}</span>}
                  typing={
                    <span className="mk-nabeeh-typing" aria-hidden="true">
                      <span className="mk-nabeeh-dot-1" />
                      <span className="mk-nabeeh-dot-2" />
                      <span className="mk-nabeeh-dot-3" />
                    </span>
                  }
                />
              </div>
            );
          })}
        </div>
      </NabeehChatPanel>
    </div>
  );
}

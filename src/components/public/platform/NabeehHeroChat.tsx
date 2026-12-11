"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { NabeehCharacter, NabeehDome, type NabeehMood } from "@/components/ui";
import type { Locale } from "@/lib/i18n/locales";

/*
 * The Nabeeh hero's chat card.
 *
 * A short conversation that keeps turning over: a question appears, Nabeeh
 * thinks for a moment, the answer arrives word by word with its source, the
 * pair rests, and the next question replaces it. The chips under the thread are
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
  source: string;
  mood: NabeehMood;
};

type ChatCopy = {
  speaker: string;
  project: string;
  badge: string;
  from: { you: string; nabeeh: string };
  sourceLabel: string;
  pick: string;
  turns: Turn[];
};

const CHAT: Record<Locale, ChatCopy> = {
  ar: {
    speaker: "نبيه",
    project: "مشروع نخلة · الاستراتيجية",
    badge: "مثال توضيحي",
    from: { you: "أنت", nabeeh: "نبيه" },
    sourceLabel: "المصدر",
    pick: "اختر سؤالاً",
    turns: [
      {
        topic: "تناقض في الإجابات",
        question: "عميلي كتب إنه يبي علامة فاخرة، وجمهوره طلاب الجامعة. وش أسوي؟",
        answer:
          "هذا تناقض يستاهل وقفة. اسأله: الطالب اللي في بالك، كم يصرف على كوب القهوة؟ جوابه يحدد لك مستوى الفخامة المناسب.",
        source: "استبيان الاكتشاف، القسم 3",
        mood: "asking",
      },
      {
        topic: "صوت العلامة",
        question: "هل تناسب هذه الجملة صوتنا؟ «نقدّم لكم أفضل الحلول المتكاملة».",
        answer:
          "تقييمها 42 من 100. علامتكم تكتب جملاً قصيرة ومباشرة، وكلمة «حلول» ليست في مفرداتكم المعتمدة. جرّب: «نصمّم لك ما يناسبك».",
        source: "دليل الصوت، فحص النبرة",
        mood: "showing",
      },
      {
        topic: "سؤال ناقص",
        question: "عميلي ما جاوب عن جمهوره المستهدف. أكمل التصميم بدونه؟",
        answer:
          "لا أنصح. هذا أهم سؤال ناقص قبل التصميم. جهّزت لك صياغة قصيرة تعيدها له، ونفتح الاستراتيجية حين يجيب.",
        source: "استبيان الاكتشاف، القسم 2",
        mood: "attentive",
      },
      {
        topic: "ألوان العلامة",
        question: "ما اللون الأساسي في علامتنا، ومتى أستخدمه؟",
        answer:
          "الأزرق الداكن، للعناوين والأزرار فقط. أما الخلفيات فللأبيض والرمادي الفاتح. تبي أفتح لك صفحة الألوان؟",
        source: "مركز العلامة، صفحة الألوان",
        mood: "showing",
      },
      {
        topic: "لا أعرف",
        question: "كم ميزانية حملة الربع القادم؟",
        answer:
          "ما لقيتها في المركز، فما أبي أخمّن. تبي أسجّلها كسؤال مفتوح في الاستراتيجية حتى نرجع لها؟",
        source: "",
        mood: "respecting",
      },
    ],
  },
  en: {
    speaker: "Nabeeh",
    project: "Nakhla project · Strategy",
    badge: "Illustrative example",
    from: { you: "You", nabeeh: "Nabeeh" },
    sourceLabel: "Source",
    pick: "Pick a question",
    turns: [
      {
        topic: "A contradiction",
        question: "My client wants a premium brand, and their audience is university students. What do I do?",
        answer:
          "That tension is worth stopping on. Ask: the student you have in mind, how much do they spend on a coffee? Their answer sets how premium it can be.",
        source: "Discovery form, section 3",
        mood: "asking",
      },
      {
        topic: "Brand voice",
        question: "Does this line fit our voice? “We deliver the best integrated solutions.”",
        answer:
          "It scores 42 out of 100. Your brand writes short, direct lines, and “solutions” is not in your approved vocabulary. Try: “We design what fits you.”",
        source: "Voice guide, tone check",
        mood: "showing",
      },
      {
        topic: "A missing answer",
        question: "My client never answered who the audience is. Can I design without it?",
        answer:
          "I would not. It is the most important gap before design. I drafted a short reply you can send back, and we open the strategy once they answer.",
        source: "Discovery form, section 2",
        mood: "attentive",
      },
      {
        topic: "Brand colours",
        question: "What is our main colour, and when do I use it?",
        answer:
          "Deep blue, for headings and buttons only. Backgrounds stay white and light grey. Want me to open the colour page?",
        source: "Brand hub, colour page",
        mood: "showing",
      },
      {
        topic: "I don't know",
        question: "What is the budget for next quarter's campaign?",
        answer:
          "I can't find it in the hub, so I won't guess. Want me to log it as an open question in the strategy so we come back to it?",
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

export function NabeehHeroChat({ locale }: { locale: Locale }) {
  const copy = CHAT[locale];
  const reduced = useSyncExternalStore(subscribeReduced, reducedNow, reducedOnServer);

  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<Phase>("rest");
  const [shown, setShown] = useState(Number.POSITIVE_INFINITY);
  const [paused, setPaused] = useState(false);

  const turn = copy.turns[active] ?? copy.turns[0];
  const total = wordsOf(turn.answer).length;
  const running = !reduced && !paused;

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

  const hold = () => {
    setPaused(true);
    settle();
  };

  const mood: NabeehMood = phase === "thinking" || phase === "question" ? "thinking" : turn.mood;
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div className="mk-nabeeh-chat-wrap">
      <figure
        className="mk-nabeeh-chat"
        dir={dir}
        onMouseEnter={hold}
        onMouseLeave={() => setPaused(false)}
        onFocus={hold}
        onBlur={() => setPaused(false)}
      >
        <figcaption className="mk-nabeeh-chat-head">
          <span className="inline-flex items-center gap-2 font-medium text-[var(--text)]">
            <NabeehDome size={22} />
            <span className="mk-bidi">{copy.speaker}</span>
          </span>
          <span className="mk-nabeeh-chat-project mk-bidi">{copy.project}</span>
          <span className="mk-nabeeh-chat-badge mk-bidi">{copy.badge}</span>
        </figcaption>

        <div className="mk-nabeeh-thread">
          {copy.turns.map((t, i) => {
            const on = i === active;
            const words = wordsOf(t.answer);
            const count = on ? Math.min(shown, words.length) : words.length;
            const visible = words.slice(0, count).join(" ");
            const hidden = words.slice(count).join(" ");
            const state = on ? phase : "rest";
            return (
              <div
                key={t.topic}
                className="mk-nabeeh-turn"
                data-active={on}
                data-phase={state}
                aria-hidden={on ? undefined : true}
              >
                <p className="mk-nabeeh-bubble mk-nabeeh-bubble-q mk-page-dir">
                  <span className="sr-only">{copy.from.you}: </span>
                  {t.question}
                </p>

                <div className="mk-nabeeh-answer">
                  <p className="mk-nabeeh-bubble mk-nabeeh-bubble-a mk-page-dir">
                    <span className="sr-only">{copy.from.nabeeh}: </span>
                    <span>{visible}</span>
                    {hidden ? <span className="mk-nabeeh-unshown">{` ${hidden}`}</span> : null}
                  </p>
                  <span className="mk-nabeeh-typing" aria-hidden="true">
                    <span className="mk-nabeeh-dot-1" />
                    <span className="mk-nabeeh-dot-2" />
                    <span className="mk-nabeeh-dot-3" />
                  </span>
                  {t.source ? (
                    <p className="mk-nabeeh-source mk-page-dir">
                      <span className="text-[var(--text-faint)]">{copy.sourceLabel}</span>
                      <span>{t.source}</span>
                    </p>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        <div role="group" aria-label={copy.pick} className="mk-nabeeh-picks">
          {copy.turns.map((t, i) => (
            <button
              key={t.topic}
              type="button"
              aria-pressed={i === active}
              onClick={() => pick(i)}
              className="mk-nabeeh-pick mk-bidi"
            >
              {t.topic}
            </button>
          ))}
        </div>

        <div className="mk-nabeeh-dome-stage" aria-hidden="true">
          <div className="mk-nabeeh-dome-rise">
            {/* 52px: the designer's face is a whole tile, and this strip is 60px tall. */}
            <NabeehCharacter size={52} mood={mood} />
          </div>
        </div>
      </figure>
    </div>
  );
}

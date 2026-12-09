import { Button, Icon, NabeehDome, Words, type IconName } from "@/components/ui";
import { NabeehHeroChat } from "./NabeehHeroChat";
import type { Locale } from "@/lib/i18n/locales";

/*
 * The Nabeeh page (/platform/nabeeh), copy v6 (9 Dec 2026).
 *
 * v6 cut the page to short lists: where it works (four), three
 * relationships, one example in Nabeeh's voice, four ways it differs from a
 * general AI, four promises and three questions. The tables of v5.1 are gone
 * on purpose ("صارا قوائم قصيرة").
 *
 * No eyebrow. v6 lists «الذكاء خلف كل ميزة» above the headline; the owner
 * asked for that label to stay off the site, so it is not in this copy.
 */

type Item = { title: string; body: string; icon: IconName };

type NabeehPageCopy = {
  headline: string;
  sub: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  coreLine: string;
  where: { headline: string; items: Item[] };
  relationships: { headline: string; items: Item[] };
  example: { speaker: string; badge: string; text: string };
  versus: { headline: string; items: string[] };
  promises: { headline: string; items: string[] };
  faq: { headline: string; items: { q: string; a: string }[] };
  closing: { headline: string; cta: { label: string; href: string } };
};

const FIRST_ANALYSIS = "/start?type=studio";

const COPY: Record<Locale, NabeehPageCopy> = {
  ar: {
    headline: "تعرّف على نبيه.",
    sub: "اسمه يعني الذي يلاحظ ما يفوت غيره. يقرأ علامتك كاملة، ويرى أين تفترق، ويعمل معك مرشداً صبوراً.",
    primaryCta: { label: "جرّب أول تحليل مجاناً", href: FIRST_ANALYSIS },
    secondaryCta: { label: "أين يعمل نبيه", href: "#every-part" },
    coreLine: "يسأل قبل أن يقول، ويُريك قبل أن يحكم. والقرار لك.",
    where: {
      headline: "نبيهٌ واحد. وفي كل خطوة.",
      items: [
        { title: "الاستبيان", body: "يحلّل الإجابات في تقرير من عشرة أقسام.", icon: "form" },
        { title: "الاستراتيجية", body: "يحوّل التحليل إلى مسودات، ويفكّر معك.", icon: "bullseye" },
        { title: "الدليل والموك اب", body: "يكتب النصوص باللغتين، ويصنع المشهد.", icon: "book" },
        { title: "للشركات", body: "يقيس كل نص على صوتك، ويجيب فريقك من المركز.", icon: "building" },
      ],
    },
    relationships: {
      headline: "نبيهٌ واحد، وثلاث علاقات.",
      items: [
        { title: "للمستقل", body: "مدرّب خاص. عميلك لا يراه أبداً.", icon: "user" },
        { title: "لمن يبني علامته", body: "مرشد من الصفر، سؤالاً واحداً كل مرة.", icon: "rocket" },
        { title: "لفريق الشركة", body: "زميل يجيب فوراً، ويشرح حين يلزم.", icon: "users" },
      ],
    },
    example: {
      speaker: "نبيه",
      badge: "مثال توضيحي",
      text: "سارة، قبل ما نكمّل عندي سؤال واحد. كتبتِ إن علامتك فاخرة، وإن جمهورك طلاب الجامعة. الطالب اللي في بالك، كم يصرف على كوب القهوة؟",
    },
    versus: {
      headline: "الذكاء العام يعرف العالم. ونبيه يعرف علامتك.",
      items: [
        "قرأ علامتك قبل أن تسأل.",
        "يرى العلامة كلها، فيرى أين تفترق.",
        "يكتب بصوتك، في اللغتين.",
        "يقول «لا أعرف» حين لا يجد الجواب في المركز.",
      ],
    },
    promises: {
      headline: "وعود",
      items: [
        "كل مسودة تُظهر مصدرها",
        "لا يرسم شعاراً أبداً",
        "نصوصك لا تُحفظ إلا إن اخترت",
        "يقول إنه ذكاء اصطناعي إن سألته",
      ],
    },
    faq: {
      headline: "أسئلة",
      items: [
        { q: "هل هو ChatGPT؟", a: "لا. يعمل على نماذج OpenAI، لكنه يجيب من علامتك أنت." },
        { q: "هل يرى عميلي أنني أستخدمه؟", a: "لا. كل ما يصله يحمل اسمك." },
        { q: "هل يغيّر علامتي وحده؟", a: "أبداً. كل ما يكتبه مسودة تنتظر موافقتك." },
      ],
    },
    closing: {
      headline: "دع نبيه يقرأ أول استبيان.",
      cta: { label: "جرّب أول تحليل مجاناً", href: FIRST_ANALYSIS },
    },
  },
  en: {
    headline: "Meet Nabeeh.",
    sub: "Its name means the one who notices what others miss. It reads your whole brand, sees where it splits, and works beside you as a patient mentor.",
    primaryCta: { label: "Try your first analysis free", href: FIRST_ANALYSIS },
    secondaryCta: { label: "Where Nabeeh works", href: "#every-part" },
    coreLine: "It asks before it tells. It shows before it judges. You decide.",
    where: {
      headline: "One Nabeeh. At every step.",
      items: [
        { title: "Forms", body: "Analyses the answers in a ten-part report.", icon: "form" },
        { title: "Strategy", body: "Turns the analysis into drafts, and thinks it through with you.", icon: "bullseye" },
        { title: "Guide and mockups", body: "Writes the copy in both languages, and makes the scene.", icon: "book" },
        {
          title: "For companies",
          body: "Checks every text against your voice, and answers your team from the hub.",
          icon: "building",
        },
      ],
    },
    relationships: {
      headline: "One Nabeeh. Three relationships.",
      items: [
        { title: "Freelancer", body: "A private coach. Your client never sees it.", icon: "user" },
        { title: "Founder", body: "A mentor from the ground up, one question at a time.", icon: "rocket" },
        { title: "Company team", body: "A colleague who answers fast, and explains when it matters.", icon: "users" },
      ],
    },
    example: {
      speaker: "Nabeeh",
      badge: "Illustrative example",
      text: "Sara, one question before we go on. You wrote that the brand is premium, and that your audience is university students. The student you have in mind, how much do they spend on a coffee?",
    },
    versus: {
      headline: "General AI knows the world. Nabeeh knows your brand.",
      items: [
        "It read your brand before you asked.",
        "It sees the whole brand, so it sees where it splits.",
        "It writes in your voice, in both languages.",
        "It says it doesn't know when the answer isn't in the hub.",
      ],
    },
    promises: {
      headline: "Promises",
      items: [
        "Every draft shows its source",
        "It never draws a logo",
        "Your text isn't kept unless you choose",
        "If you ask, it says it's an AI",
      ],
    },
    faq: {
      headline: "Questions",
      items: [
        { q: "Is it ChatGPT?", a: "No. It runs on OpenAI's models, but answers from your brand." },
        { q: "Will my client see I use it?", a: "No. Everything they get carries your name." },
        { q: "Does it change my brand on its own?", a: "Never. Everything it writes is a draft waiting for you." },
      ],
    },
    closing: {
      headline: "Let Nabeeh read your first form.",
      cta: { label: "Try your first analysis free", href: FIRST_ANALYSIS },
    },
  },
};

const CARD =
  "mk-spot mk-reach flex flex-col gap-3 rounded-[var(--radius-card)] border border-[var(--hairline-strong)] bg-[var(--surface-1)] p-6";

function ItemCard({ item }: { item: Item }) {
  return (
    <li className={CARD}>
      <span className="grid size-10 place-items-center rounded-[var(--mk-r-button)] bg-[var(--accent-soft)] text-[var(--accent-on-soft)]">
        <Icon name={item.icon} size={20} />
      </span>
      <h3 className="text-[length:var(--fs-h3)] font-[600] text-[var(--text)] mk-bidi">{item.title}</h3>
      <p className="text-[length:var(--fs-body)] leading-[1.65] text-[var(--text-muted)] mk-page-dir">{item.body}</p>
    </li>
  );
}

export function NabeehExperience({ locale }: { locale: Locale }) {
  const copy = COPY[locale];

  return (
    <div className="mk-pricing-v52">
      {/* 1. Hero: a centred intro, then a chat that keeps answering new questions */}
      <section className="mk-p52-hero">
        <div className="mk-aurora mk-aurora-live" aria-hidden="true" />
        <div className="mk-container relative z-[1]">
          <div className="mk-seq-load mx-auto flex max-w-[46rem] flex-col items-center text-center">
            <h1 className="mk-display text-[var(--text)] mk-bidi">
              <Words load>{copy.headline}</Words>
            </h1>
            <p className="mt-5 max-w-[58ch] text-[length:var(--fs-lead)] leading-[1.75] text-[var(--text-muted)] mk-page-dir">
              {copy.sub}
            </p>
            <div className="mk-cta-row justify-center">
              <Button cta={copy.primaryCta} locale={locale} variant="solid" />
              <a href={copy.secondaryCta.href} className="mk-btn mk-outline">
                <span className="mk-bidi">{copy.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          <div className="mk-load">
            <NabeehHeroChat locale={locale} />
          </div>
        </div>
      </section>

      {/* 2. The core line, then where it works */}
      <section id="every-part" className="mk-target mk-p52-band" data-reveal>
        <div className="mk-container">
          <p className="max-w-[30ch] text-[length:var(--fs-h2)] font-[600] leading-[1.25] text-[var(--text)] mk-bidi">
            {copy.coreLine}
          </p>
          <h2 className="mk-h2 mt-16 text-[var(--text)] mk-bidi">{copy.where.headline}</h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.where.items.map((item) => (
              <ItemCard key={item.title} item={item} />
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Three relationships, beside the example in Nabeeh's voice */}
      <section id="three-people" className="mk-target mk-p52-band" data-reveal>
        <div className="mk-container">
          <h2 className="mk-h2 text-[var(--text)] mk-bidi">{copy.relationships.headline}</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
            <ul className="grid grid-cols-1 gap-4">
              {copy.relationships.items.map((item) => (
                <ItemCard key={item.title} item={item} />
              ))}
            </ul>

            <figure className="mk-spot rounded-[var(--radius-card)] border border-[var(--hairline-strong)] bg-[var(--surface-1)] p-6 sm:p-8">
              <figcaption className="flex items-center gap-3">
                <NabeehDome size={28} />
                <span className="font-[600] text-[var(--text)] mk-bidi">{copy.example.speaker}</span>
                <span className="ms-auto rounded-[var(--mk-r-status)] bg-[var(--surface-2)] px-2 py-1 text-[length:var(--fs-eyebrow)] text-[var(--text-muted)] mk-bidi">
                  {copy.example.badge}
                </span>
              </figcaption>
              <blockquote className="mt-6 rounded-[var(--radius-card)] bg-[var(--accent)] p-5 text-[length:var(--fs-lead)] leading-[1.75] text-[var(--mk-on-deep)] mk-page-dir">
                {copy.example.text}
              </blockquote>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Versus general AI, and the promises */}
      <section id="versus" className="mk-target mk-p52-band" data-reveal>
        <div className="mk-container">
          <h2 className="mk-h2 max-w-[24ch] text-[var(--text)] mk-bidi">{copy.versus.headline}</h2>
          <ol className="mt-8 grid grid-cols-1 border-t border-[var(--hairline-strong)] sm:grid-cols-2">
            {copy.versus.items.map((line, i) => (
              <li
                key={line}
                className="flex items-baseline gap-4 border-b border-[var(--hairline)] py-5 pe-6 text-[length:var(--fs-lead)] text-[var(--text)] mk-page-dir"
              >
                <span className="mk-p52-index">{`0${i + 1}`}</span>
                <span>{line}</span>
              </li>
            ))}
          </ol>

          <h3 className="mt-16 text-[length:var(--fs-h3)] font-[600] text-[var(--text)] mk-bidi">
            {copy.promises.headline}
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {copy.promises.items.map((item) => (
              <li
                key={item}
                className="mk-spot flex items-start gap-2.5 rounded-[var(--radius-widget)] border border-[var(--hairline-strong)] bg-[var(--surface-1)] px-4 py-4 text-[length:var(--fs-ui)] leading-[1.6] text-[var(--text)] mk-page-dir"
              >
                <Icon name="check" className="mt-1 shrink-0 text-[var(--mk-blue-ink)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Questions */}
      <section className="mk-p52-band" data-reveal>
        <div className="mk-container">
          <div className="max-w-[740px]">
            <h2 className="mk-h2 text-[var(--text)] mk-bidi">{copy.faq.headline}</h2>
            <div className="mt-6 border-t border-[var(--hairline-strong)]">
              {copy.faq.items.map((item) => (
                <details key={item.q} className="group border-b border-[var(--hairline)]">
                  <summary className="mk-faq-summary mk-page-dir flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-medium text-[var(--text)]">
                    <span>{item.q}</span>
                    <Icon
                      name="plus"
                      size={15}
                      className="flex-none text-[var(--text-muted)] transition-transform group-open:rotate-45 group-open:text-[var(--mk-blue-ink)]"
                    />
                  </summary>
                  <p className="mk-page-dir pb-4 text-[length:var(--fs-ui)] leading-relaxed text-[var(--text-muted)]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Last call */}
      {/* The homepage's close, as every other page now ends (10 Dec 2026):
          no blue panel, and no Nabeeh mark above the line. */}
      <section className="mk-hs-final" data-reveal>
        <div className="mk-hs-final-glow" aria-hidden="true" />
        <div className="mk-container relative z-[1] flex flex-wrap items-center justify-between gap-6">
          <h2 className="mk-h2 mk-hs-final-title max-w-[44rem] text-[var(--text)] mk-bidi">{copy.closing.headline}</h2>
          <div className="mk-cta-buttons">
            <Button cta={copy.closing.cta} locale={locale} variant="solid" />
          </div>
        </div>
      </section>
    </div>
  );
}

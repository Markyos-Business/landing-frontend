"""
Part C (Platform and features) → content/{ar,en}/platform.json.

    python3 scripts/copy/parse-deck.py <deck.md> /tmp/deck.json
    python3 scripts/copy/build-platform.py /tmp/deck.json content

Thirteen feature pages share one template (hero · how it works · what's
inside · plans line · Brand Brain here · the hero button again); the hub,
Brand Brain and Built in Arabic are their own shapes. Limits in plans lines
become plans.json tokens (FIGURES), and derived figures (the partner reward)
become {$derived.*} tokens the site computes from plans.json.
"""

import json
import re
import sys

CHIP_CELL = re.compile(r"(`\[CHIP: Coming soon\]`|\*\*\[شارة: قريباً\]\*\*)\s*")

FEATURES = {
    "discovery-forms": ("Page 4", "studio"),
    "brief-analysis": ("Page 5", "studio"),
    "strategy-hub": ("Page 6", "studio"),
    "moodboards": ("Page 7", None),
    "asset-library": ("Page 8", "studio"),
    "guideline-sites": ("Page 9", "studio"),
    "studio-board": ("Page 10", "studio"),
    "handoff": ("Page 11", "studio"),
    "brand-voice": ("Page 12", "company"),
    "tone-checker": ("Page 13", "company"),
    "leadership-alignment": ("Page 14", "company"),
    "team-and-sharing": ("Page 15", "company"),
    "mockups": ("Page 16", "studio"),
}

# (lang, page, literal, replacement). Every literal must exist once.
FIGURES = [
    ("ar", "brief-analysis", "5 شهرياً في المستقل، و15 في الاستوديو", "{plans.freelancer.limits.analysisReruns} شهرياً في المستقل، و{plans.studio.limits.analysisReruns} في الاستوديو"),
    ("en", "brief-analysis", "5 a month on Freelancer, 15 on Studio", "{plans.freelancer.limits.analysisReruns} a month on Freelancer, {plans.studio.limits.analysisReruns} on Studio"),
    ("ar", "strategy-hub", "40 رسالة شهرياً في المستقل، و150 في الاستوديو، و50 لكل علامة", "{plans.freelancer.limits.strategyMessages} رسالة شهرياً في المستقل، و{plans.studio.limits.strategyMessages} في الاستوديو، و{plans.company.limits.strategyMessages} لكل علامة"),
    ("en", "strategy-hub", "40 messages a month on Freelancer, 150 on Studio, 50 per brand", "{plans.freelancer.limits.strategyMessages} messages a month on Freelancer, {plans.studio.limits.strategyMessages} on Studio, {plans.company.limits.strategyMessages} per brand"),
    ("ar", "asset-library", "من 2 جيجابايت", "من {plans.free.limits.storageGB} جيجابايت"),
    ("en", "asset-library", "from 2 GB", "from {plans.free.limits.storageGB} GB"),
    ("ar", "guideline-sites", "5 شهرياً مجاناً، و30 في المستقل، و100 في الاستوديو", "{plans.free.limits.sectionCopy} شهرياً مجاناً، و{plans.freelancer.limits.sectionCopy} في المستقل، و{plans.studio.limits.sectionCopy} في الاستوديو"),
    ("en", "guideline-sites", "5 a month free, 30 on Freelancer, 100 on Studio", "{plans.free.limits.sectionCopy} a month free, {plans.freelancer.limits.sectionCopy} on Freelancer, {plans.studio.limits.sectionCopy} on Studio"),
    ("ar", "studio-board", "· 3 في المستقل · 10 في الاستوديو، و5 إضافية بـ 10 دولارات", "· {plans.freelancer.limits.activeBrands} في المستقل · {plans.studio.limits.activeBrands} في الاستوديو، و{addOns.moreBrands.brands} إضافية بـ{$addOns.moreBrands.monthly}"),
    ("en", "studio-board", "1 active brand free · 3 on Freelancer · 10 on Studio, plus 5 more for $10", "{plans.free.limits.activeBrands} active brand free · {plans.freelancer.limits.activeBrands} on Freelancer · {plans.studio.limits.activeBrands} on Studio, plus {addOns.moreBrands.brands} more for {$addOns.moreBrands.monthly}"),
    ("ar", "tone-checker", "25 مراجعة سريعة شهرياً مجاناً · 1,000 لكل علامة", "{plans.companyFree.limits.quickToneChecks} مراجعة سريعة شهرياً مجاناً · {plans.company.limits.quickToneChecks} لكل علامة"),
    ("en", "tone-checker", "25 quick checks a month free · 1,000 per brand", "{plans.companyFree.limits.quickToneChecks} quick checks a month free · {plans.company.limits.quickToneChecks} per brand"),
    ("ar", "tone-checker", "5 مجاناً، و80 لكل علامة", "{plans.companyFree.limits.deepChecks} مجاناً، و{plans.company.limits.deepChecks} لكل علامة"),
    ("en", "tone-checker", "5 free, 80 per brand", "{plans.companyFree.limits.deepChecks} free, {plans.company.limits.deepChecks} per brand"),
    ("ar", "leadership-alignment", "3 مرات شهرياً", "{plans.company.limits.alignmentReruns} مرات شهرياً"),
    ("en", "leadership-alignment", "Re-runs: 3 a month", "Re-runs: {plans.company.limits.alignmentReruns} a month"),
    ("ar", "mockups", "3 شهرياً مجاناً، و15 في المستقل، و40 في الاستوديو، و30 لكل علامة", "{plans.free.limits.mockups} شهرياً مجاناً، و{plans.freelancer.limits.mockups} في المستقل، و{plans.studio.limits.mockups} في الاستوديو، و{plans.company.limits.mockups} لكل علامة"),
    ("en", "mockups", "3 a month free, 15 on Freelancer, 40 on Studio, 30 per brand", "{plans.free.limits.mockups} a month free, {plans.freelancer.limits.mockups} on Freelancer, {plans.studio.limits.mockups} on Studio, {plans.company.limits.mockups} per brand"),
    ("ar", "team-and-sharing", "ولكل علامة 5 محرّرين", "ولكل علامة {plans.company.limits.editors} محرّرين"),
    ("en", "team-and-sharing", "each brand has 5 editors", "each brand has {plans.company.limits.editors} editors"),
    ("ar", "handoff", "20% مما يدفعه", "{reward.percent}% مما يدفعه"),
    ("en", "handoff", "20% of what", "{reward.percent}% of what"),
    ("ar", "handoff", "15.20 دولاراً", "{$derived.reward.c4}"),
    ("en", "handoff", "$15.20", "{$derived.reward.c4}"),
    ("ar", "handoff", "30.40 دولاراً", "{$derived.reward.c8}"),
    ("en", "handoff", "$30.40", "{$derived.reward.c8}"),
]

# "Never name AI models" (the user's rule, 29 Nov 2026), and the deck's
# own note. The answer keeps what is true for any provider.
REWRITES = [
    ("ar", "brand-brain", "لا. يعمل على نماذج OpenAI، ويختار ماركيوس لكل مهمة النموذج المناسب لها. لكنه", "لا. يختار ماركيوس لكل مهمة النموذج المناسب لها، لكنه"),
    ("en", "brand-brain", "No. It runs on OpenAI's models, and Markyos picks the right one for each task. But it", "No. Markyos picks the right model for each task, but it"),
]

ENGLISH_TODAY = "English today. Arabic when you're ready. Markyos works in English alone, and the day your brand needs Arabic, nothing has to be rebuilt."


def page_by_prefix(deck, prefix, after="Page 1 · Platform hub"):
    keys = list(deck.keys())
    start = keys.index(after)
    return next(deck[k] for k in keys[start:] if k.startswith(prefix + " ·"))


def section(page, title):
    for s in page["sections"]:
        if s["title"] == title:
            return s["items"]
    return []


def quotes(items):
    return [i for i in items if i["kind"] == "quote" and (i["ar"] or i["en"])]


def cell(text):
    soon = bool(CHIP_CELL.search(text))
    text = CHIP_CELL.sub("", text).replace("**", "").strip()
    return text, soon


def rows2(table, lang, strip_number=False):
    out = []
    for r in table["rows"]:
        text, soon = cell(r[0] if lang == "ar" else r[1])
        if strip_number:
            text = re.sub(r"^\d+\s*·\s*", "", text)
        out.append({"text": text, **({"soon": True} if soon else {})})
    return out


def bold_rows(table, lang):
    """Rows written '**Lead** rest' → {lead, text}."""
    out = []
    for r in table["rows"]:
        raw = CHIP_CELL.sub("", r[0] if lang == "ar" else r[1])
        m = re.match(r"\*\*(.+?)\*\*\s*(.*)", raw)
        out.append({"lead": m.group(1), "text": m.group(2)} if m else {"text": raw.replace("**", "")})
    return out


def brain_of(items, lang):
    at = next((n for n, i in enumerate(items) if i["kind"] == "label"), None)
    if at is None:
        return None
    body = quotes(items[at:])[0]
    return {"title": items[at][lang], "body": body[lang], "soon": bool(body.get("soon"))}


def feature(page, slug, start, lang):
    meta = page["meta"]
    hero = section(page, "Hero")
    hq = quotes(hero)
    btn = next(b for i in hero for b in i.get("buttons", []))
    href = "#notify" if start is None else f"/start?type={start}"
    doc = {
        "meta": {"title": meta[f"Title ({lang.upper()})"], "description": hq[1][lang]},
        "hero": {"headline": hq[0][lang], "sub": hq[1][lang], "button": {"label": btn[lang], "href": href}},
    }
    if any(i.get("soon") for i in hero):
        doc["hero"]["soon"] = True
    # Studio board and Viewers have no steps in the deck: none are invented.
    how = next((i for i in section(page, "How it works") if i["kind"] == "table"), None)
    if how:
        doc["steps"] = [r["text"] for r in rows2(how, lang, strip_number=True)]
    inside_items = section(page, "What's inside")
    if inside_items:
        t = next(i for i in inside_items if i["kind"] == "table")
        doc["inside"] = rows2(t, lang)[:5]
        # Art direction is its own Coming soon feature (roadmap), so it carries the chip.
        for item in doc["inside"]:
            if re.search(r"Art direction|التوجيه الفني", item["text"]):
                item["soon"] = True
        plain = [q for q in quotes(inside_items) if not q.get("buttons")]
        label_at = next((n for n, i in enumerate(inside_items) if i["kind"] == "label"), len(inside_items))
        plans_lines = [q[lang] for q in plain if inside_items.index(q) < label_at]
        doc["plans"] = " ".join(plans_lines)
        doc["brain"] = brain_of(inside_items, lang)
    # Handoff: the partner reward block replaces "what's inside".
    reward = section(page, "Partner reward")
    if reward:
        rq = quotes(reward)
        t = next(i for i in reward if i["kind"] == "table")
        doc["reward"] = {"id": "reward", "headline": rq[0][lang], "body": rq[1][lang], "rows": [r["text"] for r in rows2(t, lang)]}
        doc["brain"] = brain_of(reward, lang)
    doc["brain"]["link"] = {"label": "عقل العلامة" if lang == "ar" else "Brand Brain", "href": "/platform/brand-brain"}
    return doc


def hub(page, lang):
    meta = page["meta"]
    hq = quotes(section(page, "Hero"))
    table = section(page, "Three columns")[0]
    columns, current = [], None
    brain_slugs = {"brief-analysis", "strategy-hub", "guideline-sites", "mockups", "leadership-alignment", "tone-checker"}
    for r in table["rows"]:
        if r[0].startswith("**"):
            ar, _, en = r[0].strip("*").partition(" · ")
            current = {"title": ar if lang == "ar" else en, "items": []}
            columns.append(current)
            continue
        name_ar, _, name_en = r[0].partition(" · ")
        text, soon = cell(r[1] if lang == "ar" else r[2])
        href = r[3].strip("`")
        current["items"].append({
            "title": name_ar if lang == "ar" else name_en,
            "text": text,
            "href": href,
            **({"soon": True} if soon else {}),
            **({"brain": True} if href.rsplit("/", 1)[-1] in brain_slugs else {}),
        })
    bq = quotes(section(page, "Brand Brain, the engine"))
    pq = quotes(section(page, "Four principles"))
    pt = next(i for i in section(page, "Four principles") if i["kind"] == "table")
    last = next(i for i in section(page, "Last call") if i.get("buttons"))
    return {
        "meta": {"title": meta[f"Title ({lang.upper()})"], "description": meta[f"Meta ({lang.upper()})"]},
        "hero": {"eyebrow": hq[0][lang], "headline": hq[1][lang], "sub": hq[2][lang]},
        "brain": {"title": bq[0][lang], "body": bq[1][lang], "link": {"label": bq[1]["links"][0][lang], "href": bq[1]["paths"][0]}},
        "columns": columns,
        "principles": {"headline": pq[0][lang], "items": [r["text"] for r in rows2(pt, lang)]},
        "lastCall": [
            {"label": last["buttons"][0][lang], "href": "/start?type=studio"},
            {"label": last["buttons"][1][lang], "href": "/start?type=company"},
        ],
        "brainTag": "عقل العلامة" if lang == "ar" else "Brand Brain",
    }


def brand_brain(page, lang):
    meta = page["meta"]
    hero = section(page, "Hero")
    hq = quotes(hero)
    btn = next(b for i in hero for b in i.get("buttons", []))
    link = next(i for i in hero if i.get("links"))
    every = section(page, "One brain, every part")
    eq = quotes(every)
    et = next(i for i in every if i["kind"] == "table")
    parts = []
    for r in et["rows"]:
        w_ar, _, w_en = r[0].partition(" · ")
        f_ar, _, f_en = r[1].partition(" · ")
        text, soon = cell(r[2] if lang == "ar" else r[3])
        parts.append({"where": w_ar if lang == "ar" else w_en, "who": f_ar if lang == "ar" else f_en, "text": text, **({"soon": True} if soon else {})})
    how = section(page, "How it works")
    agents = section(page, "One brain, a specialist for every task")
    aq = quotes(agents)
    at = next(i for i in agents if i["kind"] == "table")
    nb = section(page, "New brand, existing brand")
    nq = quotes(nb)
    vs = section(page, "Versus general AI")
    vq = quotes(vs)
    vt = next(i for i in vs if i["kind"] == "table")
    promises = next(i for i in section(page, "Promises") if i["kind"] == "table")
    limits = quotes(section(page, "Limits"))[0]
    faq = next(i for i in section(page, "Questions") if i["kind"] == "table")
    return {
        "meta": {"title": meta[f"Title ({lang.upper()})"], "description": meta[f"Meta ({lang.upper()})"]},
        "hero": {"eyebrow": hq[0][lang], "headline": hq[1][lang], "sub": hq[2][lang], "button": {"label": btn[lang], "href": "/start?type=studio"}, "link": {"label": link["links"][0][lang], "href": "#every-part"}},
        "everyPart": {"headline": eq[0][lang], "parts": parts, "closing": eq[1][lang]},
        "how": {"headline": quotes(how)[0][lang], "steps": bold_rows(next(i for i in how if i["kind"] == "table"), lang)},
        "agents": {
            "headline": aq[0][lang],
            "body": aq[1][lang],
            "items": [{"name": (r[0].partition(" · ")[0] if lang == "ar" else r[0].partition(" · ")[2]), "text": r[1] if lang == "ar" else r[2]} for r in at["rows"]],
        },
        "newExisting": {
            "headline": nq[0][lang],
            "rows": bold_rows(next(i for i in nb if i["kind"] == "table"), lang),
            "exampleLabel": "مثال توضيحي" if lang == "ar" else "Illustrative example",
            "example": nq[1][lang],
        },
        "versus": {
            "headline": vq[0][lang],
            "columns": ["أداة ذكاء عامة", "عقل العلامة"] if lang == "ar" else ["A general AI tool", "Brand Brain"],
            "rows": [[r[0], r[1]] if lang == "ar" else [r[2], r[3]] for r in vt["rows"]],
            "closing": vq[1][lang],
        },
        "promises": [r["text"] for r in rows2(promises, lang)],
        "limits": {"text": limits[lang], "link": {"label": limits["links"][0][lang], "href": limits["paths"][0]}},
        "faq": [[b["lead"], b["text"]] for b in bold_rows(faq, lang)],
        "mapLabel": "عقل العلامة" if lang == "ar" else "Brand Brain",
        "mapColumns": ["أين", "لمن", "ما يفعله"] if lang == "ar" else ["Where", "For", "What it does"],
    }


def arabic(page, lang):
    meta = page["meta"]
    hero = section(page, "Hero")
    hq = quotes(hero)
    btn = next(b for i in hero for b in i.get("buttons", []))
    proofs = section(page, "Six proofs")
    last = section(page, "Last call")
    doc = {
        "meta": {"title": meta[f"Title ({lang.upper()})"], "description": meta[f"Meta ({lang.upper()})"]},
        "hero": {"headline": hq[0][lang], "sub": hq[1][lang], "button": {"label": btn[lang], "href": "/start"}},
        "proofs": {"headline": quotes(proofs)[0][lang], "items": bold_rows(next(i for i in proofs if i["kind"] == "table"), lang)},
        "lastCall": {"headline": quotes(last)[0][lang], "button": {"label": btn[lang], "href": "/start"}},
    }
    # English site only (the deck writes it in English alone).
    if lang == "en":
        doc["englishToday"] = ENGLISH_TODAY
    return doc


def apply(doc, lang, key, table):
    text = json.dumps(doc, ensure_ascii=False)
    for l, page, literal, new in table:
        if l == lang and page == key:
            assert text.count(literal) >= 1, f"{lang}/{key}: '{literal}' is not in the copy any more"
            text = text.replace(literal, new)
    return json.loads(text)


def main(parsed, out_root):
    deck = json.load(open(parsed, encoding="utf-8"))
    for lang in ["ar", "en"]:
        out = {
            "hub": hub(deck["Page 1 · Platform hub"], lang),
            "brand-brain": apply(brand_brain(deck["Page 2 · Brand Brain"], lang), lang, "brand-brain", REWRITES),
            "arabic": arabic(deck["Page 3 · Built in Arabic"], lang),
            "features": {
                slug: apply(feature(page_by_prefix(deck, prefix), slug, start, lang), lang, slug, FIGURES)
                for slug, (prefix, start) in FEATURES.items()
            },
        }
        path = f"{out_root}/{lang}/platform.json"
        json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        print("wrote", path)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

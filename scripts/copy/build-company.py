"""
Parts D and E (company, resources and system pages) → content/{ar,en}/company.json.

    python3 scripts/copy/parse-deck.py <deck.md> /tmp/deck.json
    python3 scripts/copy/build-company.py /tmp/deck.json content

Each page has its own shape, so each is read on its own. Placeholders never
render ([X] reply times, PLACEHOLDER emails, the second partner's name): a
line that is only a placeholder is dropped, and the sentence around an
inline one is trimmed to what is true today. The AI provider is never
named (REWRITES). Lines the deck writes outside its quote/table syntax
(filters, categories, the cookie buttons) are in MANUAL, word for word.
"""

import json
import re
import sys

MANUAL = {
    "whatsNewFilters": {"ar": ["الكل", "للاستوديوهات", "للشركات", "تحسينات"], "en": ["All", "Studios", "Companies", "Improvements"]},
    "blogCategories": {"ar": ["الاستراتيجية", "الهوية البصرية", "العلامات ثنائية اللغة", "نبرة الصوت", "إدارة الاستوديو"], "en": ["Strategy", "Identity", "Bilingual brands", "Voice", "Running a studio"]},
    "guideFilters": {"ar": ["الكل", "للاستوديوهات", "للشركات"], "en": ["All", "For studios", "For companies"]},
    "cookieButtons": {"ar": ["موافق", "الضرورية فقط", "الإعدادات"], "en": ["Accept", "Essential only", "Settings"]},
    # Not in the deck: the Settings panel's own labels. Plain and literal.
    "cookieSettings": {
        "ar": {"essential": "الضرورية", "essentialNote": "تعمل دائماً.", "analytics": "التحليلات", "analyticsNote": "عدد الزيارات لكل صفحة، دون تعريف بك.", "save": "حفظ", "title": "إعدادات ملفات الارتباط"},
        "en": {"essential": "Essential", "essentialNote": "Always on.", "analytics": "Analytics", "analyticsNote": "Page visit counts, without identifying you.", "save": "Save", "title": "Cookie settings"},
    },
}

# (lang, page, literal, replacement): provider names out, placeholders trimmed.
REWRITES = [
    ("ar", "security", "الذكاء الاصطناعي يعمل عبر OpenAI API، ولا يُرسل إليه شيء إلا حين تطلبه.", "الذكاء الاصطناعي يعمل عبر مزوّد خارجي، ولا يُرسل إليه شيء إلا حين تطلبه."),
    ("en", "security", "The AI runs on the OpenAI API, and nothing is sent to it unless you ask.", "The AI runs through an outside provider, and nothing is sent to it unless you ask."),
    ("ar", "legal", "لا يُرسل شيء إلى مزوّد الذكاء الاصطناعي (OpenAI) إلا حين تطلب ذلك بنفسك.", "لا يُرسل شيء إلى مزوّد الذكاء الاصطناعي إلا حين تطلب ذلك بنفسك."),
    ("en", "legal", "Nothing goes to our AI provider (OpenAI) unless you ask for it.", "Nothing goes to our AI provider unless you ask for it."),
    ("ar", "contact", "وصلت رسالتك. نردّ خلال [X] يوم عمل.", "وصلت رسالتك."),
    ("en", "contact", "Got it. We'll reply within [X] working days.", "Got it."),
    ("ar", "legal", "التجربة 14 يوماً", "التجربة {trialDays} يوماً"),
    ("en", "legal", "The trial lasts 14 days", "The trial lasts {trialDays} days"),
]

PLACEHOLDER = re.compile(r"\[(X|PLACEHOLDER)[^\]]*\]")


def section(page, title):
    for s in page["sections"]:
        if s["title"] == title:
            return s["items"]
    return []


def quotes(items):
    return [i for i in items if i["kind"] == "quote" and (i["ar"] or i["en"])]


def table(items, n=0):
    return [i for i in items if i["kind"] == "table"][n]


def side(cell, lang):
    ar, _, en = cell.partition(" · ")
    return (ar if lang == "ar" else en or ar).strip()


def lead_rows(t, lang):
    out = []
    for r in t["rows"]:
        raw = r[0] if lang == "ar" else r[1]
        if PLACEHOLDER.search(raw):
            continue
        m = re.match(r"\*\*(.+?)\*\*\s*(.*)", raw)
        out.append({"lead": m.group(1), "text": m.group(2)} if m else {"text": raw.replace("**", "")})
    return out


def plain_rows(t, lang):
    return [(r[0] if lang == "ar" else r[1]).replace("**", "") for r in t["rows"]]


def meta(page, lang):
    m = page["meta"]
    return {"title": m.get(f"Title ({lang.upper()})", ""), "description": m.get(f"Meta ({lang.upper()})", "")}


def build(deck, lang):
    P = lambda key: deck[key]
    q = lambda items, n, l=lang: quotes(items)[n][l]
    out = {}

    p = P("Page 2 · Roadmap")
    cols = table(section(p, "Two columns"))["rows"]
    won = section(p, "What we won't build")
    out["roadmap"] = {
        "meta": {**meta(p, lang), "description": q(section(p, "Hero"), 1)},
        "hero": {"headline": q(section(p, "Hero"), 0), "sub": q(section(p, "Hero"), 1)},
        "columns": [
            # One list item each, in sentence case (the deck runs them as one line).
            {"title": side(r[0], lang), "items": [x.strip()[:1].upper() + x.strip()[1:] for x in (r[1] if lang == "ar" else r[2]).split("·")], "soon": n == 1}
            for n, r in enumerate(cols)
        ],
        "wontBuild": {"text": q(won, 0), "link": {"label": next(i for i in won if i.get("links"))["links"][0][lang], "href": "/contact?topic=feature"}},
    }

    p = P("Page 3 · What's new")
    top = section(p, "_top")
    out["whatsNew"] = {"meta": {**meta(p, lang), "description": q(top, 1)}, "hero": {"headline": q(top, 0), "sub": q(top, 1)}, "filters": MANUAL["whatsNewFilters"][lang]}

    p = P("Page 4 · Security")
    hero = section(p, "Hero")
    details = section(p, "The details")
    out["security"] = {
        "meta": {**meta(p, lang), "description": q(hero, 1)},
        "hero": {"headline": q(hero, 0), "sub": q(hero, 1)},
        "promises": lead_rows(table(section(p, "Three promises")), lang),
        "details": plain_rows(table(details), lang),
        # "To report a vulnerability: [PLACEHOLDER: email]" waits for the address.
    }

    p = P("Page 5 · About")
    story = quotes(section(p, "The story"))
    beliefs = section(p, "What we believe")
    team = section(p, "The team")
    out["about"] = {
        "meta": {**meta(p, lang), "description": story[0][lang]},
        "hero": {"headline": q(section(p, "Hero"), 0)},
        "story": {"text": story[0][lang], "signature": story[1][lang]},
        "beliefs": {"headline": q(beliefs, 0), "items": plain_rows(table(beliefs), lang)},
        "team": [r for r in lead_rows(table(team), lang)],
        "lastCall": {"headline": quotes(team)[0][lang], "button": {"label": quotes(team)[0]["buttons"][0][lang], "href": "/start"}},
    }

    p = P("Page 6 · Contact")
    top = section(p, "_top")
    topics = table(top, 0)["rows"]
    form = {r[0]: (r[1] if lang == "ar" else r[2]).replace("**", "") for r in table(top, 1)["rows"]}
    keys = ["sales", "support", "studios", "press", "feature"]
    out["contact"] = {
        "meta": {**meta(p, lang), "description": q(top, 1)},
        "hero": {"headline": q(top, 0), "sub": q(top, 1)},
        "topics": [
            {"id": k, "name": side(r[0], lang), **({} if PLACEHOLDER.search(r[1]) else {"text": r[1] if lang == "ar" else r[2]})}
            for k, r in zip(keys, topics)
        ],
        "form": {
            "name": form["Name"], "email": form["Email"], "who": [x.strip() for x in form["You are"].split("·")],
            "message": form["Message"], "button": form["Button"], "success": form["Success"], "error": form["Error"],
        },
    }

    p = P("Page 1 · Resources")
    top = section(p, "_top")
    rows = table(top)["rows"]
    news_label = next(i for i in top if i.get("en", "").startswith("One email"))
    out["resources"] = {
        "meta": {**meta(p, lang), "description": q(top, 1)},
        "hero": {"headline": q(top, 0), "sub": q(top, 1)},
        "sections": [{"title": side(r[0], lang), "text": r[1] if lang == "ar" else r[2], "href": r[3].strip("`")} for r in rows],
        "newsletter": {
            "headline": news_label[lang],
            "input": "بريدك الإلكتروني" if lang == "ar" else "Your email",
            "button": "اشترك" if lang == "ar" else "Subscribe",
            "under": "دون إزعاج. ألغِ متى شئت." if lang == "ar" else "No noise. Unsubscribe any time.",
        },
    }

    p = P("Page 2 · Blog")
    out["blog"] = {"meta": {**meta(p, lang), "description": q(section(p, "_top"), 0)}, "hero": {"headline": q(section(p, "_top"), 0)}, "categories": MANUAL["blogCategories"][lang]}

    p = P("Page 3 · Guides and templates")
    out["guides"] = {"meta": {**meta(p, lang), "description": q(section(p, "_top"), 0)}, "hero": {"headline": q(section(p, "_top"), 0)}, "filters": MANUAL["guideFilters"][lang]}

    p = P("Page 4 · Help centre")
    top = section(p, "_top")
    miss = next(i for i in top if i.get("links"))
    out["help"] = {
        "meta": {**meta(p, lang), "description": q(top, 0)},
        "hero": {"headline": q(top, 0), "search": q(top, 1)},
        "categories": [{"title": side(r[0], lang), "text": r[1] if lang == "ar" else r[2]} for r in table(top)["rows"]],
        "notFound": {"text": miss[lang], "link": {"label": miss["links"][0][lang], "href": "/contact?topic=support"}},
    }

    p = P("Page 5 · Compare")
    top = section(p, "_top")
    out["compare"] = {
        "meta": {**meta(p, lang), "description": q(top, 1)},
        "hero": {"headline": q(top, 0), "sub": q(top, 1)},
        "groups": [{"title": side(r[0], lang), "slugs": [s.strip().strip("`") for s in r[1].split("·")]} for r in table(top)["rows"]],
        "footnote": q(top, 2),
    }

    p = P("Page 6 · Start (sign-up)")
    s1 = section(p, "Screen 1")
    rows = table(s1)["rows"]
    card = lambda r: dict(zip(["lead", "text"], re.match(r"\*\*(.+?)\*\*\s*(.*)", r[1] if lang == "ar" else r[2]).groups()))
    out["start"] = {
        "meta": {"title": "ابدأ مجاناً · ماركيوس" if lang == "ar" else "Start free · Markyos", "description": q(s1, 0)},
        "headline": q(s1, 0),
        "cards": [{**card(rows[0]), "type": "studio"}, {**card(rows[1]), "type": "company"}],
        "hint": (rows[2][1] if lang == "ar" else rows[2][2]),
    }

    p = P("Page 7 · 404")
    top = section(p, "_top")
    nav = next(i for i in top if i.get("buttons"))
    out["notFound"] = {
        "headline": q(top, 0),
        "home": {"label": nav["buttons"][0][lang], "href": "/"},
        "links": [{"label": nav["links"][0][lang], "href": "/pricing"}, {"label": nav["links"][1][lang], "href": "/help"}],
        "hubUnavailable": quotes(top)[-1][lang],
    }

    p = P("Pages 8 to 10 · Privacy, Terms and Cookies")
    cookie = quotes(section(p, "Cookies · banner"))[0]
    out["legal"] = {
        "privacy": plain_rows(table(section(p, "Privacy · summary box")), lang),
        "terms": plain_rows(table(section(p, "Terms · summary box")), lang),
        "summaryLabel": "باختصار" if lang == "ar" else "In short",
    }
    out["cookies"] = {
        "text": re.sub(r"\s*\[[^\]]+\]", "", cookie[lang]).strip(),
        "buttons": MANUAL["cookieButtons"][lang],
        "settings": MANUAL["cookieSettings"][lang],
    }
    return out


def main(parsed, out_root):
    deck = json.load(open(parsed, encoding="utf-8"))
    for lang in ["ar", "en"]:
        doc = build(deck, lang)
        for l, page, literal, new in REWRITES:
            if l != lang:
                continue
            text = json.dumps(doc[page], ensure_ascii=False)
            assert literal in text, f"{lang}/{page}: '{literal}' is not in the copy any more"
            doc[page] = json.loads(text.replace(literal, new))
        text = json.dumps(doc, ensure_ascii=False)
        assert not PLACEHOLDER.search(text), PLACEHOLDER.search(text).group(0)
        path = f"{out_root}/{lang}/company.json"
        json.dump(doc, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        print("wrote", path)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

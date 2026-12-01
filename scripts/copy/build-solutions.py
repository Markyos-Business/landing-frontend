"""
Part B (Solutions) → content/{ar,en}/solutions.json.

    python3 scripts/copy/parse-deck.py <deck.md> /tmp/deck.json
    python3 scripts/copy/build-solutions.py /tmp/deck.json content

Maps the parsed deck onto the audience-page template: hero · four cards ·
"Brand Brain with you" · extra blocks (difference, problem, start where you
are) · pricing strip · three questions · last call. Figures in the pricing
strips are then swapped for plans.json tokens (FIGURES below), so the strips
read the same file as /pricing; tests/pages.test.ts checks the result.
"""

import json
import re
import sys

PAGES = {
    "hub": "Page 1 · Solutions hub",
    "studios": "Page 2 · Studios and agencies",
    "freelancers": "Page 3 · Freelance designers",
    "companies": "Page 4 · Companies",
}

# Figures in the deck's strips → tokens. (lang, page, literal, token)
FIGURES = [
    ("ar", "studios", "29 دولاراً", "{$plans.studio.monthly}"),
    ("en", "studios", "$29", "{$plans.studio.monthly}"),
    ("ar", "studios", "14 يوماً", "{trialDays} يوماً"),
    ("en", "studios", "14 days", "{trialDays} days"),
    ("ar", "freelancers", "12 دولاراً", "{$plans.freelancer.monthly}"),
    ("en", "freelancers", "$12", "{$plans.freelancer.monthly}"),
    ("ar", "companies", "كل علامة إضافية 19 دولاراً", "كل علامة إضافية {$addOns.extraBrand.monthly}"),
    ("en", "companies", "Each extra brand is $19", "Each extra brand is {$addOns.extraBrand.monthly}"),
    ("ar", "companies", "19 دولاراً شهرياً لكل علامة", "{$plans.company.monthly} شهرياً لكل علامة"),
    ("en", "companies", "$19 a month per brand", "{$plans.company.monthly} a month per brand"),
    ("ar", "companies", "فيها 5 محرّرين", "فيها {plans.company.limits.editors} محرّرين"),
    ("en", "companies", "with 5 editors", "with {plans.company.limits.editors} editors"),
    ("ar", "companies", "ولكل علامة 5 محرّرين", "ولكل علامة {plans.company.limits.editors} محرّرين"),
    ("en", "companies", "Each brand has 5 editors", "Each brand has {plans.company.limits.editors} editors"),
    ("ar", "companies", "جرّبه 14 يوماً", "جرّبه {trialDays} يوماً"),
    ("en", "companies", "free for 14 days", "free for {trialDays} days"),
    ("ar", "companies", "8 دولارات", "{$addOns.extraEditor.monthly}"),
    ("en", "companies", "$8", "{$addOns.extraEditor.monthly}"),
    ("ar", "studios", "20%", "{reward.percent}%"),
    ("en", "studios", "20%", "{reward.percent}%"),
]

START = {"studios": "/start?type=studio", "freelancers": "/start?type=studio", "companies": "/start?type=company"}


def section(page, title):
    for s in page["sections"]:
        if s["title"] == title:
            return s["items"]
    return []


def quotes(items):
    return [i for i in items if i["kind"] == "quote" and (i["ar"] or i["en"])]


def first(items, key):
    for i in items:
        if key in i:
            return i[key]
    return None


def split_name(cell):
    ar, _, en = cell.partition(" · ")
    return ar.strip(), (en or ar).strip()


def faq_rows(rows, lang):
    out = []
    for r in rows:
        cell = r[0] if lang == "ar" else r[1]
        m = re.match(r"\*\*(.+?)\*\*\s*(.*)", cell)
        out.append([m.group(1), m.group(2)] if m else [cell, ""])
    return out


def bi(item, lang):
    return item[lang]


def build(page, key, lang):
    meta = page["meta"]
    doc = {
        "meta": {"title": meta[f"Title ({lang.upper()})"], "description": meta[f"Meta ({lang.upper()})"]},
    }
    hero = section(page, "Hero")
    hq = quotes(hero)
    doc["hero"] = {"headline": bi(hq[0], lang), "sub": bi(hq[1], lang)}
    btn = first(hero, "buttons")
    if btn:
        doc["hero"]["button"] = {"label": btn[0][lang], "href": START[key]}

    if key == "hub":
        rows = section(page, "Three cards")[0]["rows"]
        doc["cards"] = {
            "items": [
                {"title": split_name(r[0])[0 if lang == "ar" else 1], "text": r[1] if lang == "ar" else r[2], "href": r[3].strip("`")}
                for r in rows
            ]
        }
        doc["notSure"] = bi(quotes(section(page, "Not sure?"))[0], lang)
        return doc

    cards = section(page, "Four cards")
    cq = quotes(cards)
    table = next(i for i in cards if i["kind"] == "table")
    doc["cards"] = {
        "headline": bi(cq[0], lang),
        "items": [
            {"title": split_name(r[0])[0 if lang == "ar" else 1], "text": r[1] if lang == "ar" else r[2], "href": r[3].strip("`")}
            for r in table["rows"]
        ],
    }
    # A line under the cards (companies: "and Ask the Brand, ...").
    label_at = next((n for n, i in enumerate(cards) if i["kind"] == "label"), len(cards))
    after_table = [i for i in cards[cards.index(table) + 1 : label_at] if i["kind"] == "quote"]
    for i in after_table:
        if i.get("links"):
            doc["cards"]["more"] = {"label": i["links"][0][lang], "href": i["paths"][0]}
        elif i[lang]:
            doc["cards"]["note"] = i[lang]
            if i.get("soon"):
                # The chip sits before the last item, as the deck places it:
                # «… موصّل الذكاء الاصطناعي. [قريباً] وأدلّة الأقسام.»
                head, _, tail = i[lang].rpartition(". ")
                doc["cards"]["note"] = head + "."
                doc["cards"]["noteSoon"] = tail
    brain = cards[label_at:]
    if brain:
        body = quotes(brain)[0]
        doc["brain"] = {"title": brain[0][lang], "body": body[lang]}
        if body.get("links"):
            doc["brain"]["link"] = {"label": body["links"][0][lang], "href": body["paths"][0]}

    blocks = []
    for title in ["The problem", "What makes the difference", "Start where you are"]:
        items = section(page, title)
        if not items:
            continue
        qs = quotes(items)
        block = {"id": re.sub(r"\W+", "-", title.lower()).strip("-")}
        if title == "The problem":
            block["body"] = [bi(q, lang) for q in qs]
        else:
            block["headline"] = bi(qs[0], lang)
            block["body"] = [bi(q, lang) for q in qs[1:]]
        t = next((i for i in items if i["kind"] == "table"), None)
        if t:
            # "Start where you are": rows of (situation AR, EN) [+ link].
            def row(r):
                cell = r[0] if lang == "ar" else r[1]
                m = re.match(r"\*\*(.+?)\*\*\s*(.*)", cell)
                out = {"lead": m.group(1), "text": m.group(2)} if m else {"text": cell}
                if len(r) > 2 and r[2].startswith("`"):
                    out["href"] = r[2].strip("`")
                return out

            block["rows"] = [row(r) for r in t["rows"]]
        link = next((i for i in items if i.get("links")), None)
        if link:
            block["link"] = {"label": link["links"][0][lang], "href": link["paths"][0]}
        blocks.append(block)
    # Order as the deck has it.
    order = [s["title"] for s in page["sections"]]
    blocks.sort(key=lambda b: next(n for n, t in enumerate(order) if re.sub(r"\W+", "-", t.lower()).strip("-") == b["id"]))
    doc["blocks"] = blocks

    strip = section(page, "Pricing strip")
    sq = quotes(strip)
    link_item = next(i for i in strip if i.get("links"))
    doc["pricing"] = {"lines": [bi(q, lang) for q in sq], "link": {"label": link_item["links"][0][lang], "href": link_item["paths"][0]}}

    faq = next(i for i in section(page, "Questions") if i["kind"] == "table")
    doc["faq"] = faq_rows(faq["rows"], lang)

    last = section(page, "Last call")
    lq = quotes(last)
    doc["lastCall"] = {"headline": bi(lq[0], lang), "button": {"label": first(last, "buttons")[0][lang], "href": START[key]}}
    return doc


def tokenize(doc, lang, key):
    text = json.dumps(doc, ensure_ascii=False)
    for l, page, literal, token in FIGURES:
        if l == lang and page == key:
            assert literal in text, f"{lang}/{key}: '{literal}' not in the strip any more"
            text = text.replace(literal, token)
    return json.loads(text)


def main(parsed, out_root):
    deck = json.load(open(parsed, encoding="utf-8"))
    for lang in ["ar", "en"]:
        out = {key: tokenize(build(deck[title], key, lang), lang, key) for key, title in PAGES.items()}
        path = f"{out_root}/{lang}/solutions.json"
        json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        print("wrote", path)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

"""
Parse the Arabic master deck (site copy v5.3) into page JSON.

    python3 scripts/copy/parse-deck.py <deck.md> <out-dir>

The deck writes every string twice, Arabic then English: blockquote pairs
(`> AR` / `>` / `> EN`), tables with AR and EN columns, and buttons and links
in brackets (`**[زر: …]**` / `**[Button: …]**`, `**[رابط: …]**` `/path`).
This reads a page into an ordered list of sections, each a list of items:

    {"kind": "quote", "ar": "...", "en": "...", "button": {...}, "link": {...}}
    {"kind": "table", "head": [...], "rows": [[...], ...]}
    {"kind": "label", "ar": "...", "en": "..."}     a bold line «عقل العلامة معك · Brand Brain with you»

Team notes never reach the output: [CONFIRM], [DESIGN], [Note], *Tool:*,
*Why it works:* and placeholders are dropped here, so a page cannot render
one (the audit checks the built pages again).
"""

import json
import re
import sys

DROP = re.compile(r"^\s*(\[(CONFIRM|Note|PLACEHOLDER)|`\[DESIGN|\*Tool:|\*Why( it works)?:|\*Why it works|---$)")
BTN_AR = re.compile(r"\*\*\[زر: ([^\]]+)\]\*\*")
BTN_EN = re.compile(r"\*\*\[Button: ([^\]]+)\]\*\*")
LINK_AR = re.compile(r"\*\*\[رابط: ([^\]]+)\]\*\*")
LINK_EN = re.compile(r"\*\*\[Link: ([^\]]+)\]\*\*")
PATH = re.compile(r"`(/[^`\s]*)`")
# An inline team note inside a sentence or a cell: «… لكل قناة إعدادها. [CONFIRM]».
INLINE_NOTE = re.compile(r"\s*\[(CONFIRM|PLACEHOLDER|Note)[^\]]*\]")
CHIP = re.compile(r"(`\[CHIP: Coming soon\]`|\*\*\[شارة: قريباً\]\*\*)\s*")


def clean(text):
    """Strip markdown emphasis and the bracket syntax, keep the words."""
    text = INLINE_NOTE.sub("", text)
    text = BTN_AR.sub("", text)
    text = BTN_EN.sub("", text)
    text = LINK_AR.sub("", text)
    text = LINK_EN.sub("", text)
    text = PATH.sub("", text)
    text = text.replace("**", "").strip()
    text = re.sub(r"\s+·\s*$", "", text)
    return re.sub(r"\s{2,}", " ", text).strip()


def quote_item(ar_line, en_line):
    item = {"kind": "quote"}
    soon = bool(CHIP.search(ar_line) or CHIP.search(en_line))
    ar_line, en_line = CHIP.sub("", ar_line), CHIP.sub("", en_line)
    b_ar, b_en = BTN_AR.findall(ar_line), BTN_EN.findall(en_line)
    l_ar, l_en = LINK_AR.findall(ar_line), LINK_EN.findall(en_line)
    paths = PATH.findall(ar_line) or PATH.findall(en_line)
    if b_ar or b_en:
        item["buttons"] = [{"ar": a, "en": e} for a, e in zip(b_ar, b_en)]
    if l_ar or l_en:
        item["links"] = [{"ar": a, "en": e} for a, e in zip(l_ar, l_en)]
    if paths:
        item["paths"] = paths
    item["ar"], item["en"] = clean(ar_line), clean(en_line)
    if soon:
        item["soon"] = True
    return item


def table_rows(lines):
    rows = []
    for line in lines:
        cells = [INLINE_NOTE.sub("", c).strip() for c in line.strip().strip("|").split("|")]
        if all(re.fullmatch(r":?-{2,}:?", c) for c in cells if c):
            continue
        rows.append(cells)
    return rows


def parse_page(lines):
    page = {"meta": {}, "sections": []}
    section = {"title": "_top", "items": []}
    page["sections"].append(section)
    i = 0
    while i < len(lines):
        line = lines[i].rstrip("\n")
        if line.startswith("### ") or line.startswith("#### "):
            section = {"title": line.lstrip("#").strip(), "items": []}
            page["sections"].append(section)
            i += 1
            continue
        if DROP.match(line) or not line.strip():
            i += 1
            continue
        if line.startswith(">"):
            block = []
            while i < len(lines) and lines[i].startswith(">"):
                block.append(lines[i][1:].strip())
                i += 1
            paras = [p for p in "\n".join(block).split("\n\n")]
            # AR lines then EN lines; multi-line quotes keep their line breaks.
            if len(paras) >= 2:
                ar = [l for l in paras[0].split("\n") if l]
                en = [l for l in paras[1].split("\n") if l]
                if len(ar) == len(en) and len(ar) > 1:
                    section["items"].append({"kind": "lines", "items": [quote_item(a, e) for a, e in zip(ar, en)]})
                else:
                    section["items"].append(quote_item(" ".join(ar), " ".join(en)))
            continue
        if line.startswith("|"):
            block = []
            while i < len(lines) and lines[i].startswith("|"):
                block.append(lines[i])
                i += 1
            rows = table_rows(block)
            if rows and rows[0] and rows[0][0] == "Field":
                for r in rows[1:]:
                    page["meta"][r[0]] = r[1]
                continue
            section["items"].append({"kind": "table", "head": rows[0], "rows": rows[1:]})
            continue
        m = re.match(r"^\*\*(.+?) · (.+?)\*\*\s*(\(.*\))?$", line)
        if m:
            section["items"].append({"kind": "label", "ar": m.group(1), "en": m.group(2)})
        i += 1
    page["sections"] = [s for s in page["sections"] if s["items"]]
    return page


def main(deck, out):
    lines = open(deck, encoding="utf-8").read().split("\n")
    pages, current, title = {}, None, None
    for line in lines:
        m = re.match(r"^## (Pages? [\d to]+ · .+)$", line)
        # Any other heading at this level or above ("## Review · Part B",
        # "# Part C") ends the page: reviews are notes for the team.
        if m or line.startswith("# ") or line.startswith("## "):
            if current is not None:
                pages[title] = parse_page(current)
            current, title = ([], m.group(1)) if m else (None, None)
            continue
        if current is not None:
            current.append(line)
    if current is not None:
        pages[title] = parse_page(current)
    json.dump(pages, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(pages)} pages → {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

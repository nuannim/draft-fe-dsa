"""
Build lab-data.js from the lab folders.

    python tools/build_lab_data.py

Reads every labNN/ folder that has labNN.md, test_labNN.py and one starter file
per problem (labNN_p1.py, labNN_p2.py, ...) and writes lab-data.js at the repo
root. The website reads it:
  - index.html        (Roadmap, Results: titles, stars, deadlines)
  - flowchart-web/    (Lab Flowchart: problem text + test cases)
  - lab-web/          (Python Lab: problem text, starter files, test file)

Run it again every time you change a file in lab*/.
Python 3 only. Nothing to install.

Stars and deadline for each problem: put this line right under the problem
heading in labNN.md (the comment does not show when the .md is read):

    ## Problem 3 — Point in Circle *(homework)*

    <!-- stars: 2 · due: 2026-12-17 23:59 -->

stars: 0 to 5, halves allowed (2.5). due: YYYY-MM-DD HH:MM, Thai time.
"""

import html
import importlib.util
import io
import json
import re
import sys
from contextlib import redirect_stdout
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "lab-data.js"


# ------------------------------------------------------------------
# A small Markdown -> HTML converter.
# It covers what the lab sheets use: headings, paragraphs, tables,
# fenced code, lists (with indented code inside), blockquotes, ---,
# raw <details>/<summary> lines, `code`, **bold**, *italic*, [links](url).
# ------------------------------------------------------------------

def inline(text):
    codes = []

    def keep_code(m):
        codes.append("<code>%s</code>" % html.escape(m.group(1), quote=False))
        return "\x00%d\x00" % (len(codes) - 1)

    text = re.sub(r"`([^`]+)`", keep_code, text)
    text = html.escape(text, quote=False)
    text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)
    text = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<i>\1</i>", text)
    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", r'<a href="\2">\1</a>', text)
    return re.sub(r"\x00(\d+)\x00", lambda m: codes[int(m.group(1))], text)


def table(rows):
    def cells(line):
        line = line.strip()
        if line.startswith("|"):
            line = line[1:]
        if line.endswith("|"):
            line = line[:-1]
        return [c.strip() for c in line.split("|")]

    head = cells(rows[0])
    body = [cells(r) for r in rows[2:]]
    out = ['<div class="tw"><table class="t"><thead><tr>']
    out += ["<th>%s</th>" % inline(c) for c in head]
    out.append("</tr></thead><tbody>")
    for r in body:
        out.append("<tr>" + "".join("<td>%s</td>" % inline(c) for c in r) + "</tr>")
    out.append("</tbody></table></div>")
    return "".join(out)


LIST_ITEM = re.compile(r"^(\d+\.|[-*])\s+(.*)$")

# A picture in a lab sheet: a line such as
#     <img src="fig_quadrant.svg" alt="..." width="420">
# GitHub and VS Code show the .svg file. The website gets the SVG itself, put inside the page,
# so it works offline (Flowchart Lab) and follows light / dark mode. Lines next to each other
# become one row of pictures.
FIG = re.compile(r'^<img\s+src="(fig_[\w-]+\.svg)"[^>]*>$')
FIG_DIR = [None]  # the lab folder being built


def inline_svg(name):
    path = FIG_DIR[0] / name
    if not path.exists():
        sys.exit("picture not found: %s" % path)
    svg = path.read_text(encoding="utf-8").strip()
    svg = re.sub(r"<\?xml[^>]*>\s*", "", svg)
    return " ".join(line.strip() for line in svg.splitlines())


def convert(md):
    lines = md.replace("\r\n", "\n").split("\n")
    out = []
    i = 0
    n = len(lines)
    while i < n:
        line = lines[i]
        s = line.strip()

        if not s or (s.startswith("<!--") and s.endswith("-->")):
            i += 1
            continue

        if s.startswith("```"):
            lang = s[3:].strip()
            i += 1
            body = []
            while i < n and not lines[i].strip().startswith("```"):
                body.append(lines[i])
                i += 1
            i += 1  # closing fence
            cls = ' class="lang-%s"' % lang if lang else ""
            out.append("<pre><code%s>%s</code></pre>"
                       % (cls, html.escape("\n".join(body), quote=False)))
            continue

        m = re.match(r"^(#{1,6})\s+(.*)$", s)
        if m:
            level = len(m.group(1))
            out.append("<h%d>%s</h%d>" % (level, inline(m.group(2)), level))
            i += 1
            continue

        if re.match(r"^-{3,}$", s):
            i += 1
            continue  # section breaks are drawn by the page itself

        if FIG.match(s):
            figs = []
            while i < n and FIG.match(lines[i].strip()):
                figs.append(inline_svg(FIG.match(lines[i].strip()).group(1)))
                i += 1
            out.append('<div class="figs">%s</div>' % "".join(figs))
            continue

        if s.startswith("<"):
            out.append(s)  # raw HTML such as <details><summary>...</summary>
            i += 1
            continue

        if s.startswith("|"):
            rows = []
            while i < n and lines[i].strip().startswith("|"):
                rows.append(lines[i])
                i += 1
            out.append(table(rows))
            continue

        if s.startswith(">"):
            quote = []
            while i < n and lines[i].strip().startswith(">"):
                quote.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            out.append("<blockquote>%s</blockquote>" % convert("\n".join(quote)))
            continue

        m = LIST_ITEM.match(s)
        if m:
            ordered = m.group(1)[0].isdigit()
            items = []
            while i < n:
                m = LIST_ITEM.match(lines[i].strip()) if not lines[i].startswith(" ") else None
                if not m:
                    break
                body = [m.group(2)]
                i += 1
                while i < n:
                    if lines[i].startswith("  "):
                        body.append(lines[i][3:] if lines[i].startswith("   ") else lines[i][2:])
                        i += 1
                    elif not lines[i].strip() and i + 1 < n and lines[i + 1].startswith("  "):
                        body.append("")
                        i += 1
                    else:
                        break
                inner = convert("\n".join(body))
                if inner.count("<p>") == 1 and inner.startswith("<p>") and inner.endswith("</p>"):
                    inner = inner[3:-4]
                items.append("<li>%s</li>" % inner)
                if i + 1 < n and not lines[i].strip() and LIST_ITEM.match(lines[i + 1].strip()) \
                        and not lines[i + 1].startswith(" "):
                    i += 1
            tag = "ol" if ordered else "ul"
            out.append("<%s>%s</%s>" % (tag, "".join(items), tag))
            continue

        para = []
        while i < n:
            t = lines[i].strip()
            if (not t or t.startswith(("```", "#", "|", ">", "<")) or re.match(r"^-{3,}$", t)
                    or LIST_ITEM.match(t)):
                break
            para.append(t)
            i += 1
        out.append("<p>%s</p>" % "<br>".join(inline(p) for p in para))

    return "\n".join(out)


# ------------------------------------------------------------------
# Split a lab sheet into: title, intro, problems.
# ------------------------------------------------------------------

PROBLEM_HEAD = re.compile(r"^##\s+Problem\s+(\d+)\s*[—–-]\s*(.*)$")
# "· speed" at the end marks a problem with a big test that only fast (good Big-O) code passes in time.
META = re.compile(r"<!--\s*stars:\s*([\d.]+)\s*·\s*due:\s*(\d{4}-\d\d-\d\d \d\d:\d\d)\s*(·\s*speed\s*)?-->")


def split_sheet(md, lab):
    lines = md.replace("\r\n", "\n").split("\n")
    title = ""
    intro, problems, current = [], [], None
    for line in lines:
        if not title and line.startswith("# "):
            title = line[2:].strip()
            continue
        m = PROBLEM_HEAD.match(line.strip())
        if m:
            name = m.group(2)
            when = ""
            w = re.search(r"\*\((.*?)\)\*\s*$", name)
            if w:
                when = w.group(1)
                name = name[:w.start()].strip()
            current = {"num": int(m.group(1)), "title": name, "when": when, "lines": []}
            problems.append(current)
            continue
        (current["lines"] if current else intro).append(line)

    for p in problems:
        body = "\n".join(p.pop("lines"))
        meta = META.search(body)
        if not meta:
            sys.exit("%s problem %d: add <!-- stars: N · due: YYYY-MM-DD HH:MM --> under the heading"
                     % (lab, p["num"]))
        stars = float(meta.group(1))
        if not (0 <= stars <= 5 and stars * 2 == int(stars * 2)):
            sys.exit("%s problem %d: stars must be 0-5 in steps of 0.5" % (lab, p["num"]))
        p["stars"] = stars
        p["due"] = meta.group(2)
        p["speed"] = bool(meta.group(3))
        fn = re.search(r"```python\s*\ndef\s+(\w+)\s*\(([^)]*)\)", body)
        cls = re.search(r"```python\s*\nclass\s+(\w+)\s*:\s*\n\s+def\s+__init__\s*\(\s*self\s*,?([^)]*)\)", body)
        if cls:  # a class problem: fn = class name, params = the __init__ parameters after self
            p["kind"] = "class"
            p["fn"] = cls.group(1)
            p["params"] = [x.strip() for x in cls.group(2).split(",") if x.strip()]
        else:
            p["fn"] = fn.group(1) if fn else ""
            p["params"] = [x.strip() for x in fn.group(2).split(",") if x.strip()] if fn else []
        p["html"] = convert(body)
    return title, convert("\n".join(intro)), problems


def load_cases(folder, lab):
    """Read PROBLEMS from test_labNN.py: {function name: [{args, expect}]} as Python literals."""
    sys.path.insert(0, str(folder))
    try:
        spec = importlib.util.spec_from_file_location("_t_" + lab, folder / ("test_" + lab + ".py"))
        mod = importlib.util.module_from_spec(spec)
        with redirect_stdout(io.StringIO()):
            spec.loader.exec_module(mod)
    finally:
        sys.path.remove(str(folder))
        sys.modules.pop(lab, None)
    # Only small function cases go into lab-data.js (the Flowchart Lab and "Draw it first?" use them).
    # Class problems and big inputs (problem 5 of lab03 has 100,000 numbers) stay in the test file only.
    out = {}
    for name, cases in mod.PROBLEMS:
        small = []
        if name[:1].isupper():  # a class problem
            out[name] = small
            continue
        for case in cases:
            args, exp = case
            item = {"args": [repr(a) for a in args], "expect": repr(exp)}
            if sum(len(a) for a in item["args"]) + len(item["expect"]) <= 300:
                small.append(item)
        out[name] = small
    return out


def find_labs():
    labs = {}
    for folder in sorted(ROOT.glob("lab[0-9][0-9]")):
        lab = folder.name
        md, test = folder / (lab + ".md"), folder / ("test_" + lab + ".py")
        if not (md.exists() and test.exists()):
            print("skip %s (needs %s and %s)" % (lab, md.name, test.name))
            continue
        FIG_DIR[0] = folder
        title, intro, problems = split_sheet(md.read_text(encoding="utf-8"), lab)
        starters, missing = {}, []
        for p in problems:
            f = folder / ("%s_p%d.py" % (lab, p["num"]))
            if f.exists():
                starters[str(p["num"])] = f.read_text(encoding="utf-8")
            else:
                missing.append(f.name)
        if missing:
            print("skip %s (missing starter files: %s)" % (lab, ", ".join(missing)))
            continue
        cases = load_cases(folder, lab)
        for p in problems:
            p["cases"] = cases.get(p["fn"], [])
            if not p["cases"] and p.get("kind") != "class":
                print("  warning: %s problem %d (%s) has no test cases" % (lab, p["num"], p["fn"]))
        labs[lab] = {
            "id": lab,
            "title": title,
            "intro": intro,
            "problems": problems,
            "starters": starters,
            "test": test.read_text(encoding="utf-8"),
        }
        print("%s: %d problems  (%s)" % (lab, len(problems), title.encode("ascii", "replace").decode()))
    return labs


def main():
    labs = find_labs()
    if not labs:
        sys.exit("No lab folders found.")
    data = json.dumps({"labs": labs}, ensure_ascii=False, indent=1).replace("</", "<\\/")
    OUTPUT.write_text("// Built by tools/build_lab_data.py from lab*/ - do not edit by hand.\n"
                      "window.LAB_DATA = " + data + ";\n", encoding="utf-8", newline="\n")
    print("wrote %s (%.1f KB)" % (OUTPUT.name, OUTPUT.stat().st_size / 1024))


if __name__ == "__main__":
    main()

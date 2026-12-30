"""Fail if a built page shows a raw character code such as "&frac12;" to the reader (run after build.py, from the repo root).

mdlite.inline() escapes text, then restores the entities the content uses. On 2026-12-30 it missed names with digits in
them, so nine physics pages printed "&frac12;at2" instead of "½at2"."""
import glob, html, json, re, sys
from html.parser import HTMLParser

sys.path.insert(0, ".")
import mdlite

CODE = re.compile(r"&(?:#\d+|#x[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);")
bad = []


def shown(s):
    """Codes left in text a reader sees, ignoring ones that are not real entities."""
    return [c for c in CODE.findall(s) if html.unescape(c) != c]


for src, want in (("&frac12;mv<sup>2</sup>", "&frac12;mv<sup>2</sup>"), ("&Delta;x &#8594; &#x2192;", "&Delta;x &#8594; &#x2192;"),
                  ("a & b < c", "a &amp; b &lt; c")):
    if mdlite.inline(src) != want:
        bad.append(f"mdlite.inline({src!r}) gave {mdlite.inline(src)!r}")


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.found, self.skip, self.ld = [], None, False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script", "style"):
            self.skip, self.ld = tag, a.get("type") == "application/ld+json"
        for k in ("content", "alt", "title", "aria-label", "placeholder"):
            self.found += shown(a.get(k) or "")

    def handle_endtag(self, tag):
        if tag == self.skip:
            self.skip = None

    def handle_data(self, data):
        if self.skip is None:
            self.found += shown(data)
        elif self.skip == "script" and self.ld and data.strip():
            json.loads(data)
            self.found += shown(data)


pages = 0
for p in sorted(glob.glob("**/*.html", recursive=True)):
    if p.startswith((".deploy", "node_modules", "templates", "content", "tests")):
        continue
    pages += 1
    page = Page()
    page.feed(open(p, encoding="utf-8").read())
    page.close()
    if page.found:
        bad.append(f"{p}: {len(page.found)} raw code(s), e.g. {page.found[0]}")

if pages < 100:
    bad.append(f"only {pages} pages found; run build.py first, from the repo root")
print("\n".join(bad) if bad else f"no raw character codes on {pages} pages")
sys.exit(1 if bad else 0)

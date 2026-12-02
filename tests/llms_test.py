#!/usr/bin/env python3
"""/llms.txt (built by build.py): starts with the site name, every link is an absolute https://www.studystore.co URL that is in
sitemap.xml, no link is listed twice, and every $ price shown matches the catalog in site.json."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://www.studystore.co"
fail = []
f = ROOT / "llms.txt"
if not f.exists():
    print("FAIL: llms.txt missing (run python3 build.py)")
    sys.exit(1)
txt = f.read_text()
if not txt.startswith("# StudyStore\n"):
    fail.append("does not start with '# StudyStore'")
sitemap = set(re.findall(r"<loc>([^<]+)</loc>", (ROOT / "sitemap.xml").read_text()))
links = re.findall(r"\]\(([^)]+)\)", txt)
if not links:
    fail.append("no links")
for u in links:
    if not u.startswith(BASE + "/"):
        fail.append(f"not on {BASE}: {u}")
    elif u not in sitemap:
        fail.append(f"not in sitemap.xml: {u}")
for u in {u for u in links if links.count(u) > 1}:
    fail.append(f"duplicate link: {u}")
site = json.loads((ROOT / "site.json").read_text())
price = {f"{BASE}/products/{x['slug']}": x["price"] for x in site["products"] + site.get("bundles", [])}
for line in txt.splitlines():
    if "$" not in line:
        continue
    m = re.search(r"\]\(([^)]+)\)", line)
    shown = re.findall(r"\$\d+(?:\.\d+)?", line)
    if not m or m.group(1) not in price or shown != [price[m.group(1)]]:
        fail.append(f"price does not match the catalog: {line[:100]}")
if fail:
    print("FAIL:\n" + "\n".join(fail))
    sys.exit(1)
print(f"llms_test: ok ({len(links)} links)")

#!/usr/bin/env python3
"""Every local /assets/ file that a built page links to must pass the deploy allowlist in tools/deploy_pages.sh.
Runs the same rsync filter as the deploy into a temp dir and checks each linked asset was copied (guards against
a new file type, e.g. the Notion template CSV, being linked but silently left out of the deploy and served as a 404)."""
import os, re, subprocess, sys, tempfile, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
sh = open("tools/deploy_pages.sh").read()
m = re.search(r"rsync -a --prune-empty-dirs \\\n(.*?)\./ \.deploy/", sh, re.S)
assert m, "rsync allowlist not found in tools/deploy_pages.sh"
args = re.findall(r"--(include|exclude) '([^']+)'", m.group(1))
linked = set()
for f in glob.glob("**/*.html", recursive=True):
    if f.startswith((".deploy/", "node_modules/", "templates/", "content/")):
        continue
    for href in re.findall(r'(?:href|src)="([^"#?]*assets/(?:tools|free)/[^"#?]+)"', open(f, encoding="utf-8", errors="ignore").read()):
        path = os.path.normpath(os.path.join(os.path.dirname(f), href)) if not href.startswith("/") else href.lstrip("/")
        if os.path.exists(path):
            linked.add(path)
with tempfile.TemporaryDirectory() as tmp:
    cmd = ["rsync", "-a", "--prune-empty-dirs"] + [f"--{k}={v}" for k, v in args] + ["./", tmp + "/"]
    subprocess.run(cmd, check=True)
    missing = sorted(p for p in linked if not os.path.exists(os.path.join(tmp, p)))
if missing:
    print("FAIL: linked assets left out of the deploy allowlist:", *missing, sep="\n  ")
    sys.exit(1)
print(f"ok: {len(linked)} linked assets/tools and assets/free files pass the deploy allowlist")

#!/usr/bin/env python3
"""Adds the visit counter to every game's page. Run after publishing a new build of a game (its index.html is replaced then). Safe to run again."""
import pathlib
ROOT = pathlib.Path(__file__).resolve().parents[1]
TAG = '<script data-goatcounter="https://polycule.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script><script defer src="/visits.js"></script>'
for g in ("play", "brick-hazard", "ccg", "saltwater-supper", "frostline", "starshell"):
    p = ROOT / g / "index.html"
    if not p.is_file():
        print("not checked out:", g); continue
    s = p.read_text()
    if "goatcounter" in s:
        print("already there:", g); continue
    i = s.lower().rfind("</body>")
    p.write_text(s[:i] + TAG + s[i:] if i >= 0 else s + TAG); print("added:", g)

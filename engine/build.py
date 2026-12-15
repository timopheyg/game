#!/usr/bin/env python3
"""Сборка игр: engine/engine.html + games/<папка>/{bank.js, theme.js, theme.css, meta.json} -> <выход>/index.html

Запуск:  python3 engine/build.py            (собрать все игры)
         python3 engine/build.py tema1      (собрать одну)
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tpl = open(os.path.join(ROOT, "engine", "engine.html"), encoding="utf-8").read()

def build(slug):
    src = os.path.join(ROOT, "games", slug)
    rd = lambda n: open(os.path.join(src, n), encoding="utf-8").read().strip()
    meta = json.loads(rd("meta.json"))
    html = tpl
    for key, val in [("@@THEMECOLOR@@", meta["color"]), ("@@TITLE@@", meta["title"]), ("@@SEARCH@@", meta["search"]),
                     ("@@BANK@@", rd("bank.js")), ("@@CSS@@", rd("theme.css")), ("@@THEME@@", rd("theme.js"))]:
        assert html.count(key) == 1, key
        html = html.replace(key, val)
    out = os.path.join(ROOT, meta.get("out", slug))
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(html)
    print("OK", slug, "->", os.path.relpath(os.path.join(out, "index.html"), ROOT))

slugs = sys.argv[1:] or sorted(d for d in os.listdir(os.path.join(ROOT, "games")) if os.path.isdir(os.path.join(ROOT, "games", d)))
for s in slugs:
    build(s)

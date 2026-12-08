"""Automated regression and consistency checks (TC-01, 02, 03, 05, 09, 12, 20).

Usage:
  python3 -m http.server 8765 --directory site   # in another terminal
  pip install playwright && python3 -m playwright install chromium
  python3 tests/auto_tests.py http://localhost:8765
Writes auto_results.md; exits with code 1 if any check fails.
"""
import sys, re, glob, os
from urllib.parse import urljoin, urlparse
from playwright.sync_api import sync_playwright
BASE = sys.argv[1].rstrip('/')
PAGES = ['index','education','portfolio','projects','activities','plans','contact']
LANGS = ['kk','ru','en']
results = []
def rec(tc, ok, note): results.append((tc, 'PASS' if ok else 'FAIL', note)); print(tc, 'PASS' if ok else 'FAIL', note)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    # TC-01 internal links
    bad = []; checked = set()
    urls = [f'{BASE}/'] + [f'{BASE}/{l}/{x}.html' for l in LANGS for x in PAGES]
    for u in urls:
        pg.goto(u)
        for h in pg.eval_on_selector_all('a[href]', 'e=>e.map(a=>a.href)'):
            if urlparse(h).netloc == urlparse(BASE).netloc:
                h = h.split('#')[0]
                if h in checked: continue
                checked.add(h)
                r = pg.request.get(h)
                if r.status != 200: bad.append((u, h, r.status))
    rec('TC-01', not bad, f'{len(checked)} unique internal links checked, broken: {bad}')
    # TC-02 switcher keeps same page, TC-03 lang + title
    errs2 = []; errs3 = []
    for l in LANGS:
        for x in PAGES:
            pg.goto(f'{BASE}/{l}/{x}.html')
            if pg.evaluate('document.documentElement.lang') != l: errs3.append((l, x, 'lang'))
            if not pg.title() or pg.evaluate("document.querySelector('meta[name=description]').content")=='' : errs3.append((l,x,'title/meta'))
            if pg.evaluate("document.characterSet") != 'UTF-8': errs3.append((l,x,'charset'))
            for t in LANGS:
                href = pg.get_attribute(f'.lang-switcher a[hreflang={t}]', 'href')
                if not urljoin(pg.url, href).endswith(f'/{t}/{x}.html'): errs2.append((l, x, t, href))
    rec('TC-02', not errs2, f'21 pages x 3 switcher links, wrong: {errs2}')
    rec('TC-03', not errs3, f'lang, title, meta, UTF-8 on 21 pages, problems: {errs3}')
    # TC-05 no horizontal scroll
    over = []
    for w in (320, 375, 768, 1024, 1280, 1920):
        v = b.new_page(viewport={'width': w, 'height': 800})
        for l in LANGS:
            for x in PAGES:
                v.goto(f'{BASE}/{l}/{x}.html')
                sw = v.evaluate('document.documentElement.scrollWidth')
                if sw > w: over.append((w, l, x, sw))
        v.close()
    rec('TC-05', not over, f'6 widths x 21 pages, overflow: {over}')
    # TC-09 localized validation
    exp = {'kk': 'Атыңызды', 'ru': 'Введите имя', 'en': 'Please enter your name'}
    e9 = []
    for l in LANGS:
        pg.goto(f'{BASE}/{l}/contact.html'); pg.click('button[type=submit]')
        msg = pg.eval_on_selector_all('.error', 'e=>e.map(x=>x.textContent)')
        if not msg[0].startswith(exp[l]) or '' in msg or pg.evaluate('document.activeElement.id') != 'name': e9.append((l, msg))
    rec('TC-09', not e9, f'empty form in kk/ru/en shows 3 localized errors and focuses Name: {e9 or "ok"}')
    # TC-12 mobile menu
    m = b.new_page(viewport={'width': 375, 'height': 800}); m.goto(f'{BASE}/ru/education.html')
    before = m.is_visible('#site-nav'); m.click('.menu-button'); after = m.is_visible('#site-nav')
    cur = m.get_attribute('#site-nav a[aria-current=page]', 'href'); m.keyboard.press('Escape'); closed = not m.is_visible('#site-nav')
    rec('TC-12', (not before) and after and cur == 'education.html' and closed, f'hidden->open->Esc closes, current={cur}')
    # TC-20 no JS
    nj = b.new_context(java_script_enabled=False, viewport={'width': 375, 'height': 800}).new_page()
    nj.goto(f'{BASE}/kk/index.html')
    rec('TC-20', nj.is_visible('#site-nav') and nj.is_visible('h1'), 'JS disabled at 375px: nav and content visible')
    b.close()
open('auto_results.md', 'w').write('| Test | Result | Evidence |\n|---|---|---|\n' + ''.join(f'| {a} | {b_} | {c} |\n' for a, b_, c in results))

sys.exit(0 if all(r[1] == 'PASS' for r in results) else 1)

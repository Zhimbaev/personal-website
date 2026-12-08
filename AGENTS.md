# AGENTS.md — instructions for AI coding agents

## Scope
Static, trilingual (kk / ru / en) personal website of Zamir Zhimbaev, hosted on InfinityFree.
Requirements and IDs (FR-xx, NFR-xx, US-xx, AC-xx) are defined in `docs/` (TSIS #01 report).
Do only what the task asks. Do not add new pages, features or dependencies without being asked.

## Hard constraints
- Plain HTML5 + one CSS file (`site/assets/css/style.css`) + vanilla JS. **No frameworks, bundlers, npm packages, CDNs, web fonts, analytics or trackers.**
- Everything deployable lives in `site/`. It must work by copying `site/` into Apache `htdocs/`.
- No server-side code, no database, no secrets, no API keys.
- **Content must be truthful.** Use only facts already in the pages or given by the author. Never invent achievements, skills, numbers, testimonials or placeholder text (no lorem ipsum, no TODO).
- **Privacy:** never add a phone number, address, student ID, grades, documents or other people's data.

## Commands
- Preview: `python3 -m http.server 8000 --directory site` (or `npm run dev`)
- Regression checks (run after every change to shared markup): `python3 tests/auto_tests.py http://localhost:8765`
- Syntax check JS: `node --check site/assets/js/main.js site/assets/js/i18n.js site/assets/js/gateway.js`

## Conventions
- Each page exists in `site/kk/`, `site/ru/`, `site/en/` with **the same file name**:
  `index, education, portfolio, projects, activities, plans, contact` (`.html`).
- Every page: `<meta charset="UTF-8">`, correct `<html lang>`, translated `<title>` and meta description,
  four `hreflang` alternates (kk, ru, en, x-default) with absolute https URLs to the same page, the favicon link,
  the inline `html.js` script before the stylesheet, `?v=<version>` on CSS/JS links (bump it on every CSS/JS change), and the same header, nav, language switcher and footer.
- **When the header, nav or footer changes, update all 21 language pages identically.**
- One `h1` per page; no skipped heading levels; every image has `alt`, `width`, `height`.
- User-visible JS strings live in `site/assets/js/i18n.js` for all three languages. Never hard-code
  English in `main.js`. Never insert user input with `innerHTML`.
- CSS: mobile-first, CSS variables, BEM-like class names (`block__element--modifier`).
- Commit messages: Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`).

## Acceptance criteria to keep passing
- AC-01/02: home intro, photo and switcher visible; no horizontal scroll at 375 px.
- AC-03/04: switcher opens the same page in the other language; `lang` and title match.
- AC-08/09: invalid form input shows a message in the page language; valid input opens `mailto:` and stores nothing.
- AC-11/12: mobile menu works, current page highlighted, keyboard focus visible.
- AC-13: unknown URL shows the trilingual 404 page with styles.
- Navigation and content still work with JavaScript disabled.

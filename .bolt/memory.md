# Project memory

## Product intent & audience

- Personal website for Zamir Zhimbaev, 2nd-year student at SITE, KBTU (Almaty); goal: backend software engineer.
- Audience: prospective employers/internship contacts, university peers; self-hosted on InfinityFree (Apache).
- Multi-language intent: EN live now (iteration 1); KK and RU planned for iteration 2 at `site/kk/`, `site/ru/` mirroring EN file names.
- Language gateway at `site/index.html` (KK/RU/EN links; JS auto-redirect via localStorage `lang` or `navigator.language`, default `en`; works without JS).

## Brand personality & voice

- Restrained, factual, first-person; no embellishment — content limited strictly to user-supplied facts (no invented achievements, numbers, or testimonials).
- Tone similar to karpathy.ai / mihaileric.com: simple, professional, understated.

## Visual design & UX direction

- Light background, single green accent color, cards with subtle shadows, subtle fade-in animation (respects `prefers-reduced-motion`).
- System font stack, CSS variables, mobile-first CSS, responsive 320–1920px with no horizontal scroll.
- Icons as inline SVG only; no external requests (no web fonts, CDNs, analytics).
- Accessibility patterns: semantic landmarks, one h1/page, skip-to-content link, visible focus outlines, contrast ≥ 4.5:1, keyboard-usable menu (☰/✕ toggle below 768px, `aria-expanded`, Esc closes, `aria-current` on active page).
- Home photo is a gray placeholder until user uploads real image to `assets/img/zamir.jpg` (alt: "Portrait of Zamir Zhimbaev").

## Decisions, constraints & rationale

- Strict static-only stack: plain HTML5, one CSS file (`assets/css/style.css`), vanilla ES6 JS; no frameworks, bundlers, or npm deps; optional `package.json` with only a `dev` script (`npx serve site`).
- Deployment model: copy `site/` contents to Apache htdocs; `.htaccess` forces HTTPS, UTF-8 charset, `ErrorDocument 404 /404.html` (trilingual 404 page).
- JS modules: `main.js` (Navigation, LanguageSwitcher saving to localStorage, ContactForm with validate/showError/clearErrors/buildMailto), `i18n.js` (en/ru/kk validation messages, `get(lang)` via `document.documentElement.lang`).
- Contact form: no backend — validation client-side, then `mailto:z_zhimbaev@kbtu.kz` with encodeURIComponent subject/body; never insert user input as innerHTML; errors in aria-live regions.
- Every page: UTF-8, `<html lang="en">`, unique title + meta description, hreflang alternate links (kk/ru/en), shared header (nav: Home, Education, Portfolio, Projects, Activities, Plans, Contact; lang switcher ҚАЗ|РУС|ENG pointing to same page in `../kk/` etc.) and footer (© 2026, privacy link to `contact.html#privacy`, GitHub, Telegram).
- Core content readable with JS disabled; images have width/height, `loading="lazy"` except home portrait.
- Old Vite scaffold files were removed during this build.

## Open questions & assumptions

- Iteration 2: create KK and RU page sets; assume identical file names and structure under `kk/` and `ru/`.
- Placeholder `zamir.jpg` needs replacement with the user's real photo (same path/name).
- Accent color (green) was an inferred choice; user may want to adjust.
- Privacy text and contact details assumed stable (email `z_zhimbaev@kbtu.kz`, Telegram `t.me/mizariosss`, GitHub `github.com/Zhimbaev`).
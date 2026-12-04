# Deutsch Linie · A2.1 → B1.2

An interactive German course website: **48 sessions** in four levels (A2.1, A2.2, B1.1, B1.2), styled as a U-Bahn network map — every level is a line, every session a station.

Each session has seven parts:

1. **Wortschatz** – 12 words with gender colours, audio and example sentences; flashcards
2. **Grammatik** – explanation, table, examples, typing drill
3. **Hören** – text read aloud (normal / slow), comprehension questions, dictation
4. **Schreiben** – writing task with live checklist, useful phrases and a model text
5. **Dialog** – listen and read, fill the gaps, role-play
6. **Quiz ×3** – vocabulary (generated), grammar, mixed
7. **Spiele** – Memory, der/die/das, word scramble, sentence builder, hear & type

Plus a searchable **vocabulary trainer** (576 words) and a **grammar index**.

No framework and no runtime dependencies: plain HTML, CSS and JavaScript modules. Audio uses the browser's built-in German voice (Web Speech API). Progress is stored in the browser's `localStorage`.

## Getting started

```bash
npm install          # dev tools only (esbuild, Playwright)
npm start            # http://localhost:8080
```

The source uses ES modules, which browsers do not load from `file://`. To open the site without a server, use the offline build:

```bash
npm run build        # → dist/deutsch-linie.html (one self-contained file)
```

## Scripts

| Command | What it does |
|---|---|
| `npm start` | Serves the site locally |
| `npm run validate` | Checks all 48 sessions against the content rules in [docs/CONTENT.md](docs/CONTENT.md) |
| `npm test` | Validation + end-to-end tests in headless Chromium (run `npx playwright install chromium` once) |
| `npm run build` | Bundles everything into `dist/deutsch-linie.html` |
| `npm run check` | Tests and build — the same as CI |

## Project structure

```
├── index.html                  Page shell: header, <main>, footer
├── css/
│   ├── base.css                Design tokens, reset, buttons, form fields
│   ├── layout.css              Header, home, level page, session frame, trainer, grammar index
│   └── components.css          The seven session steps
├── js/
│   ├── main.js                 Entry point: routing, header controls
│   ├── config.js               Levels, steps, quizzes, storage keys
│   ├── core/
│   │   ├── actions.js          Event delegation (data-action / data-input-action)
│   │   ├── router.js           Hash routes (#a21, #a21-3, #wortschatz, #grammatik)
│   │   └── session-context.js  State of the open session + repaint hooks
│   ├── services/
│   │   ├── progress.js         Progress and drafts in localStorage
│   │   └── speech.js           Text-to-speech
│   ├── utils/                  dom.js, german.js (answer checking, articles), random.js
│   ├── views/                  home, level, session, vocabulary-bank, grammar-index
│   └── components/
│       ├── shared.js           Speaker button, umlaut keyboard
│       ├── flashcards.js       Flashcard deck
│       └── steps/              One module per session step
├── data/
│   ├── index.js                Loads all levels, lookup helpers
│   └── levels/                 a21.js, a22.js, b11.js, b12.js — the course content
├── scripts/                    serve.js, validate-content.js, build.js
├── tests/e2e.test.js           Clicks through every session in Chromium
└── docs/CONTENT.md             Content schema and authoring rules
```

### How it fits together

- **Views** return HTML strings for a page; `main.js` puts them into `<main>` when the URL hash changes.
- **Step components** (`js/components/steps/*`) each export `render(session, mode)` and, if needed, `afterRender()`. They register their click handlers by name with `registerActions()`; elements use `data-action="name"`.
- **session-context.js** holds the open session, step and sub-mode, and gives components `markStepDone()` and `renderPanel()` without importing the view.
- All content text goes through `escapeHtml()`; only `grammar.explanation` is trusted HTML.

## Editing content

Change the files in `data/levels/`, then run `npm run validate`. The schema and rules are in [docs/CONTENT.md](docs/CONTENT.md).

## Deploying to GitHub Pages

Settings → Pages → *Deploy from a branch* → `main` / root. The site runs directly from the source files.

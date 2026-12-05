# Deutsch Linie · A2.1 → B1.2

**Live:** https://deutsch-linie.aohbn6.workers.dev (Cloudflare Workers + D1, deployed by CI on every push to `main`)

An interactive German course website: **48 sessions** in four levels (A2.1, A2.2, B1.1, B1.2) plus a parallel line **Beruf** (10 sessions of German for the job search and work), styled as a U-Bahn network map — every level is a line, every session a station.

Each session has nine parts, covering all four exam skills:

1. **Wortschatz** (Vorentlastung) – 12 words with gender colours, audio and example sentences; flashcards
2. **Hören** (Input) – text read aloud (normal / slow), comprehension questions, dictation
3. **Lesen** (Input) – an exam-style text (Goethe Lesen part) with multiple-choice or richtig/falsch questions
4. **Grammatik** (Formfokus) – explanation, table, examples, typing drill
5. **Dialog** (gelenkte Übung) – listen and read, fill the gaps, role-play
6. **Sprechen** (mündliche Produktion) – repeat model sentences (checked by speech recognition in Chrome, Edge and Safari), then record an exam-style speaking task, listen back, self-check and compare with a model answer
7. **Schreiben** (schriftliche Produktion) – writing task with live checklist, useful phrases and a model text. Free feedback: **Fehler prüfen** marks spelling and grammar mistakes with suggestions ([LanguageTool](https://languagetool.org) public API, sent only on click); **Für Claude kopieren** copies the text with task and Goethe criteria for a full correction on claude.ai
8. **Quiz ×3** – vocabulary (generated), grammar, mixed
9. **Spiele** – Memory, der/die/das, word scramble, sentence builder, hear & type

Each level ends with a **Modultest** (`#a21-test` …): a mock exam with vocabulary, grammar, reading and listening drawn at random from all twelve sessions. 60 % passes, as in the Goethe exams.

Plus:

- **Beruf** (`#beruf`): job ads, CV in Nominalstil, cover letter, phone calls and networking, two interview sessions (career story; strengths, weaknesses, salary), employment contract, first week in the team, technical reports (engineering German) and project meetings. Same nine steps and a Modultest; it revises the B1 grammar in job situations and can run in parallel from B1.1.
- **Fehlerheft** (`#fehlerheft`): your own mistakes, saved when you apply a LanguageTool suggestion, pasted from Claude's correction (the copy-for-Claude prompt asks for one line per mistake: `original → correction | category | explanation`) or entered by hand. Shows your most frequent mistake categories with the sessions that train them, and brings each mistake back for spaced review.
- **Satzbau** (`#satzbau`): a word-order trainer for speaking. 10 patterns (verb in position 2, questions, modal verb + infinitive, Perfekt, separable verbs, weil/dass/wenn, clause first, where „nicht“ goes, the middle field, deshalb/trotzdem vs. aber/denn), 80 everyday sentences. Say the sentence (speech recognition), tap the word tiles or type it – from English or by ear. Verbs are coloured (position 2 vs. end) and words out of place are marked.
- **Alltagsdeutsch** (`#alltag`): 104 everyday spoken phrases in 10 situations (greetings, reactions, colleagues, bakery, going out, feelings, yes/no, problems, chat abbreviations, Bavarian in Munich), each with standard meaning, English and a register label (neutral, locker, bairisch, derb); a dialogue per situation switchable between spoken and textbook German; a quiz; and how spoken grammar differs from exam German. Phrases can be saved to your own words.
- **Starke Verben** (`#verben`): 149 irregular verbs for A2–B1 (present, Präteritum, Perfekt), drilled in rounds of ten with spaced repetition.
- **Vocabulary trainer** (`#wortschatz`, 696 course words): search and filter, flashcards, **own words** (they join the review), and **Anki export** of the current selection.
- A **grammar index** and a **curriculum page** (`#lehrplan`).

## Curriculum

The course is aligned with the CEFR (GER) and the Goethe/ÖSD A2 and B1 exams. Every session has three can-do objectives, a CEFR placement of its grammar, a topic area and an exam link, and follows the same input-before-output cycle. Grammar areas form spiral strands across the four levels. The full syllabus is in **[docs/CURRICULUM.md](docs/CURRICULUM.md)**, generated from the course data.

## Progress

- **Mastery, not clicks.** A step is ticked only when its best result reaches the mastery score: Wortschatz 70 %, Hören 75 %, Lesen 75 %, Grammatik 65 %, Dialog 60 %, Sprechen 70 % (half repetition, half self-check), Schreiben 80 % of the checklist (and the minimum word count), each of the three quizzes 60 %, Spiele finished. Scores below the target are shown in the step bar.
- **Mein Fortschritt** (`#fortschritt`): overall and per-level progress with Modultest results, the recommended next session (or the Modultest once a level is complete), study days and streak, mastery per grammar strand and the steps not yet passed.
- **Wiederholung:** words you did not know (flashcards, vocabulary quiz, article and dictation games) and grammar exercises you got wrong (grammar step, Modultest) go into a five-box spaced-repetition queue (review after 0, 1, 3, 7, 14 days).
- **Sync across browsers:** two ways, both with the same merge rules (mastered steps and best scores are never lost; a reset applies everywhere):
  - **Cloudflare** (main deployment): a Worker serves the site and a sync API backed by D1. You create a sync key on your first device and enter it on the others. See **[docs/DEPLOY.md](docs/DEPLOY.md)**.
  - **Claude artifact:** on claude.ai progress syncs through your Claude account, no setup.
  - On static hosting (GitHub Pages, offline file) progress stays in the browser; a backup code moves it manually. The footer shows the current sync status.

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
| `npm run validate` | Checks all 48 sessions against the content and curriculum rules in [docs/CONTENT.md](docs/CONTENT.md) |
| `npm run docs` | Regenerates [docs/CURRICULUM.md](docs/CURRICULUM.md) from the data |
| `npm test` | Validation + end-to-end tests in headless Chromium (run `npx playwright install chromium` once) |
| `npm run build` | Bundles everything into `dist/deutsch-linie.html` |
| `npm run deploy` | Builds `dist/site` and deploys the Worker to Cloudflare (CI does this on every push to `main`) |
| `npm run dev:cloudflare` | Runs the real Worker locally (workerd + local D1) |
| `npm run check` | Tests and build — the same as CI |

## Project structure

```
├── index.html                  Page shell: header, <main>, footer
├── css/
│   ├── base.css                Design tokens, reset, buttons, form fields
│   ├── layout.css              Header, home, level page, session frame, trainer, grammar index
│   └── components.css          The nine session steps
├── js/
│   ├── main.js                 Entry point: routing, header controls
│   ├── config.js               Levels, steps, quizzes, storage keys
│   ├── core/
│   │   ├── actions.js          Event delegation (data-action / data-input-action)
│   │   ├── router.js           Hash routes (#a21, #a21-3, #a21-test, #wortschatz, #verben, #fehlerheft …)
│   │   └── session-context.js  State of the open session + repaint hooks
│   ├── services/
│   │   ├── progress.js         Scores, mastery, study days, review queue, Modultest results, backup
│   │   ├── progress-merge.js   Pure merge of two progress copies (tested in Node)
│   │   ├── cloud-sync.js       Cross-browser sync: Claude artifact store or own server (sync key)
│   │   ├── speech.js           Text-to-speech
│   │   ├── text-check.js       Free proofreading via the LanguageTool API
│   │   ├── claude-prompt.js    Correction request for claude.ai
│   │   ├── correction-parser.js, mistake-categories.js   Fehlerheft
│   │   ├── anki-export.js      Anki import file
│   │   └── voice-input.js      Speech recognition and audio recording (speaking step)
│   ├── utils/                  dom.js, german.js (answer checking, articles), random.js, word-order.js (order-aware checks)
│   ├── views/                  home, level, level-test, session, vocabulary-bank, grammar-index, curriculum,
│   │                           progress-dashboard, mistake-book (Fehlerheft), verb-trainer, everyday, word-order-trainer
│   └── components/
│       ├── shared.js           Speaker button, umlaut keyboard
│       ├── flashcards.js       Flashcard deck
│       ├── correction-import.js  Paste Claude's correction into the Fehlerheft
│       ├── practice-tabs.js    Tabs under „Üben“: Wörter / Satzbau / Starke Verben / Alltagsdeutsch
│       └── steps/              One module per session step
├── data/
│   ├── index.js                Loads all levels, lookup helpers
│   ├── curriculum.js           Grammar strands → prerequisites and follow-ups
│   ├── verbs.js                149 strong and irregular verbs
│   ├── everyday.js             Alltagsdeutsch: phrases, dialogues, spoken grammar
│   ├── word-order.js           Satzbau patterns and sentences (verbs marked *…* and _…_)
│   └── levels/                 a21.js, a22.js, b11.js, b12.js, beruf.js — the course content
├── worker/                     Cloudflare Worker: index.js, api.js (sync API), d1-store.js
├── wrangler.jsonc              Worker config: static assets + D1 binding
├── scripts/                    serve.js (dev server + API), validate-content.js, build.js, build-site.js, build-curriculum-doc.js
├── tests/
│   ├── e2e.test.js             Clicks through every session in Chromium
│   ├── sync.test.js            Two browsers sharing one (fake) Claude store
│   ├── sync-server.test.js     Two browsers syncing through the server with a sync key
│   ├── worker-api.test.js      Sync API: auth, merge, limits
│   └── progress-merge.test.js  Merge rules
└── docs/
    ├── CURRICULUM.md           Syllabus: objectives, CEFR placement, strands (generated)
    ├── DEPLOY.md               Cloudflare setup and sync
    └── CONTENT.md              Content schema and authoring rules
```

### How it fits together

- **Views** return HTML strings for a page; `main.js` puts them into `<main>` when the URL hash changes.
- **Step components** (`js/components/steps/*`) each export `render(session, mode)` and, if needed, `afterRender()`. They register their click handlers by name with `registerActions()`; elements use `data-action="name"`. A step that holds a resource (the microphone in Sprechen) exports `leave()`, called when another step opens.
- **session-context.js** holds the open session, step and sub-mode, and gives components `markStepDone()` and `renderPanel()` without importing the view.
- All content text goes through `escapeHtml()`; only `grammar.explanation` is trusted HTML.

## Editing content

Change the files in `data/levels/`, then run `npm run validate`. The schema and rules are in [docs/CONTENT.md](docs/CONTENT.md).

## Deploying

- **Cloudflare (recommended, with sync):** see [docs/DEPLOY.md](docs/DEPLOY.md). After the one-time setup every push to `main` deploys automatically.
- **GitHub Pages (no sync):** Settings → Pages → *Deploy from a branch* → `main` / root.

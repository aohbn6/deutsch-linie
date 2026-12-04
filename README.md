# Deutsch Linie · A2.1 → B1.2

An interactive German course website with **48 sessions** (12 per level: A2.1, A2.2, B1.1, B1.2).

Each session has 7 parts:
1. **Wortschatz** – 12 words with gender colours, audio, example sentences and flashcards
2. **Grammatik** – explanation, table, examples and a typing drill
3. **Hören** – listening text (normal / slow), questions and dictation
4. **Schreiben** – writing task with live checklist and model text
5. **Dialog** – listen, fill the gaps, role-play
6. **3 Quizze** – vocabulary, grammar, mixed
7. **Spiele** – Memory, der/die/das, word scramble, sentence builder, hear & type

Plus a searchable vocabulary trainer (576 words) and a grammar index.

## Run
Open `index.html` in a browser – no build step, no dependencies. Audio uses the browser's German speech voice. Progress is saved in the browser (localStorage).

## Structure
- `index.html` – the app
- `levels/*.js` – session content (two files per level)
- `tools/check.js` – content validator: `node tools/check.js levels/*.js`

## GitHub Pages
Settings → Pages → Deploy from branch `main` / root, and the site is live.

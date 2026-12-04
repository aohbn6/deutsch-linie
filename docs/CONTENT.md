# Content guide

All course content lives in `data/levels/` — one file per level (`a21.js`, `a22.js`, `b11.js`, `b12.js`).
Each file exports an array of 12 session objects. The app never needs code changes to add or edit content.

After editing, run:

```bash
npm run validate   # content rules
npm run docs       # regenerate docs/CURRICULUM.md
```

## Curriculum structure

`data/curriculum.js` lists the **grammar strands**: for each grammatical area, the sessions that introduce and then extend it, in course order. A session's prerequisites („Baut auf“) are derived from these strands. Every session must belong to at least one strand.

## Session object

| Field | Type | Notes |
|---|---|---|
| `id` | string | `<level>-<number>`, e.g. `a22-4`. Also the URL: `#a22-4` |
| `level` | string | `a21`, `a22`, `b11`, `b12` or `beruf` (see `js/config.js`; `beruf` is a parallel line with 10 sessions) |
| `number` | number | 1–12 |
| `title` | string | Session title (German) |
| `theme` | string | Topic shown as a tag |
| `grammarTopic` | string | Shown as the grammar heading and in the grammar index |
| `cefr` | string | Placement of the grammar structure: `A2`, `A2/B1`, `B1`, `B1/B2` or `B2` |
| `grammarFocus` | string | `productive` (learners use it) or `receptive` (learners recognise it; only above A2) |
| `domain` | string | Topic area, e.g. `Wohnen`, `Arbeit und Beruf` |
| `examFocus` | string | The Goethe A2/B1 exam part the tasks prepare for, e.g. `Goethe B1 · Schreiben Teil 2 (Meinung im Forum)`; Beruf sessions use `Beruf · …` |
| `checkpoint` | boolean | `true` for the last session of a level (Modulabschluss) |
| `objectives` | string[] | Exactly 3 can-do statements starting with „Ich kann …“ (or „Ich erkenne …“ for receptive goals) |
| `vocabulary` | array | ≥ 10 entries, ≥ 3 singular nouns |
| `grammar` | object | see below |
| `listening` | object | see below |
| `reading` | object | see below |
| `writing` | object | see below |
| `dialogue` | object | see below |
| `speaking` | object | see below |
| `quizzes` | object | `{ grammar: Question[], mixed: Question[] }`, ≥ 5 each |

### Vocabulary entry

```js
{ word: 'der Wecker', forms: 'die Wecker', english: 'alarm clock', example: 'Mein Wecker hat nicht geklingelt.' }
```

- Nouns start with their article. The article sets the gender colour.
- Plural-only nouns: `word: 'die Eltern'`, `forms: 'Pl.'`.
- Verbs: `forms` holds the 3rd person and Perfekt, e.g. `'steht auf – ist aufgestanden'`.
- Adjectives and phrases: `forms: ''`.

### Grammar

```js
{
  explanation: '<p>HTML with <b>highlights</b> and <ul> lists</p>',  // trusted HTML
  table: { headers: ['', 'Akkusativ', 'Dativ'], rows: [['ich', 'mich', 'mir']] },
  examples: [{ german: '…', english: '…' }],          // ≥ 4
  exercises: [{ sentence: 'Ich ___ müde.', answers: ['bin'], hint: '' }],  // ≥ 6, exactly one ___
}
```

`answers` lists every accepted answer. Checking ignores case, punctuation and ä/ae-style spelling.

### Listening

```js
{ title: '…', text: 'Plain sentences ending in . ! or ?', questions: [Question] }  // ≥ 4 questions
```

The text is read sentence by sentence; avoid abbreviations with dots (`z. B.`) and decimal numbers.
Two medium-length sentences (5–13 words, not the first) are used for the dictation.

### Reading

```js
{
  title: '…',
  examPart: 'Goethe B1 · Lesen Teil 1 (Blogtext)',  // must name a Goethe A2/B1 Lesen part
  textType: 'Blog',                                  // shown above the text: E-Mail, Anzeige, Zeitungsartikel …
  text: '…',                                         // A2 ≥ 80 words, B1 ≥ 85 words (short practice texts)
  questions: [Question],                             // ≥ 4; richtig/falsch = options ['Richtig', 'Falsch']
}
```

The text should use the session's vocabulary and grammar and avoid structures from later sessions.

### Speaking

```js
{
  examPart: 'Goethe A2 · Sprechen Teil 2 (über sich erzählen)',  // must name a Goethe A2/B1 Sprechen part
  task: '…',            // shown as the exam task
  points: ['…'],        // ≥ 3 content points; also the learner's self-check list
  phrases: ['…'],       // ≥ 3 useful phrases
  modelAnswer: '…',     // ≥ 50 words, spoken style, uses the session grammar; read aloud by the browser
}
```

The repetition part (Nachsprechen) uses the first six dialogue lines, so no extra content is needed.

### Writing

```js
{
  task: '…',
  points: ['…'],
  wordRange: { min: 60, max: 90 },
  checklist: [{ label: 'weil-Satz', pattern: '\\bweil\\b' }],  // case-insensitive RegExp source
  phrases: ['Ich finde, dass …'],
  modelText: '…',  // must satisfy every checklist pattern and reach wordRange.min
}
```

### Dialogue

```js
{ title: '…', situation: 'English description', lines: [{ speaker: 'Mia', german: 'Wie war dein {Wochenende}?', english: '…' }] }
```

Words in `{curly braces}` become gaps (≥ 5 per dialogue). The first speaker is shown on the left.

### Question

```js
{ prompt: '…', options: ['a', 'b', 'c'], answer: 0 }  // answer = index of the correct option
```

Options are shuffled when shown, except two-option questions and der/die/das.

## Strong verbs

`data/verbs.js` lists the verbs for the trainer, one per line:
`infinitive | present (er/sie/es, only if irregular) | Präteritum | Perfekt | English | A2 or B1`.
Alternatives are separated by ` / `; every Perfekt form starts with `hat` or `ist`. `npm run validate` checks the list.

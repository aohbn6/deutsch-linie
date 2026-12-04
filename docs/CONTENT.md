# Content guide

All course content lives in `data/levels/` — one file per level (`a21.js`, `a22.js`, `b11.js`, `b12.js`).
Each file exports an array of 12 session objects. The app never needs code changes to add or edit content.

After editing, run:

```bash
npm run validate
```

## Session object

| Field | Type | Notes |
|---|---|---|
| `id` | string | `<level>-<number>`, e.g. `a22-4`. Also the URL: `#a22-4` |
| `level` | string | `a21`, `a22`, `b11` or `b12` (see `js/config.js`) |
| `number` | number | 1–12 |
| `title` | string | Session title (German) |
| `theme` | string | Topic shown as a tag |
| `grammarTopic` | string | Shown as the grammar heading and in the grammar index |
| `vocabulary` | array | ≥ 10 entries, ≥ 3 singular nouns |
| `grammar` | object | see below |
| `listening` | object | see below |
| `writing` | object | see below |
| `dialogue` | object | see below |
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

### Writing

```js
{
  task: '…',
  points: ['…'],
  wordRange: { min: 60, max: 90 },
  checklist: [{ label: 'weil-Satz', pattern: '\\bweil\\b' }],  // case-insensitive RegExp source
  phrases: ['Ich finde, dass …'],
  modelText: '…',  // must satisfy every checklist pattern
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

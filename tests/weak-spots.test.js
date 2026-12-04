/**
 * Unit tests for the Fehlerheft parser, the Anki export and the strong-verb checks.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCorrections } from '../js/services/correction-parser.js';
import { categoryOfRule, matchCategory } from '../js/services/mistake-categories.js';
import { buildAnkiFile } from '../js/services/anki-export.js';
import { isVerbFormCorrect } from '../js/utils/german.js';
import { VERBS, getVerb } from '../data/verbs.js';

test('Claude corrections are read from a pasted answer, other lines are ignored', () => {
  const pasted = `Here is your corrected text.
1. **ich habe gefahren** → **ich bin gefahren** | Perfekt: haben/sein | Movement verbs take sein.
2. „mit der Bus“ -> „mit dem Bus“ | Artikel & Kasus | mit + Dativ
- weil ich habe Zeit → weil ich Zeit habe: verb goes to the end
Corrected text: Gestern bin ich mit dem Bus gefahren.`;
  const result = parseCorrections(pasted);
  assert.equal(result.length, 3);
  assert.deepEqual(result[0], {
    original: 'ich habe gefahren', correction: 'ich bin gefahren', category: 'Perfekt: haben/sein', explanation: 'Movement verbs take sein.',
  });
  assert.equal(result[1].correction, 'mit dem Bus');
  assert.equal(result[2].category, 'Wortstellung');
});

test('free-text and LanguageTool categories map onto the Fehlerheft list', () => {
  assert.equal(matchCategory('wrong case after mit'), 'Artikel & Kasus');
  assert.equal(matchCategory('something else entirely'), 'Sonstiges');
  assert.equal(categoryOfRule('GERMAN_SPELLER_RULE', 'TYPOS'), 'Rechtschreibung');
  assert.equal(categoryOfRule('DE_AGREEMENT', 'GRAMMAR'), 'Artikel & Kasus');
  assert.equal(categoryOfRule('DE_CASE', 'CASING'), 'Groß-/Kleinschreibung');
});

test('Anki file has import headers and one tab-separated row per card', () => {
  const file = buildAnkiFile([
    { entry: { word: 'die Schraube', forms: 'die Schrauben', english: 'screw', example: 'Die Schraube <M8> hält.' }, tag: 'eigen' },
    { entry: { word: 'gehen', english: 'to go' }, tag: 'A2_1' },
  ]);
  const lines = file.trim().split('\n');
  assert.equal(lines[0], '#separator:Tab');
  const rows = lines.filter((line) => !line.startsWith('#'));
  assert.equal(rows.length, 2);
  assert.deepEqual(rows[0].split('\t'), [
    'die Schraube<br><small>die Schrauben</small>', 'screw<br><i>Die Schraube &lt;M8&gt; hält.</i>', 'DeutschLinie eigen',
  ]);
});

test('strong-verb answers accept alternatives and an optional pronoun', () => {
  const stehen = getVerb('stehen');
  assert.ok(isVerbFormCorrect('hat gestanden', stehen.perfect));
  assert.ok(isVerbFormCorrect('ist gestanden', stehen.perfect));
  assert.ok(isVerbFormCorrect('er ist gegangen', getVerb('gehen').perfect));
  assert.ok(isVerbFormCorrect('ass', getVerb('essen').past));
  assert.ok(!isVerbFormCorrect('hat gegangen', getVerb('gehen').perfect));
  assert.ok(VERBS.length >= 140);
});

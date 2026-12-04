/**
 * Unit tests for text helpers used by the speaking step and the router.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spokenMatch } from '../js/utils/german.js';

test('spoken match ignores case, punctuation, umlaut spelling and word order', () => {
  assert.equal(spokenMatch('Ich bin früh aufgestanden.', 'ich bin frueh aufgestanden'), 1);
  assert.equal(spokenMatch('Wann kommst du?', 'du kommst wann'), 1);
});

test('spoken match counts number words as digits, as recognisers write them', () => {
  assert.equal(spokenMatch('Ich bin um sechs Uhr aufgestanden.', 'Ich bin um 6 Uhr aufgestanden'), 1);
});

test('spoken match gives partial credit and does not count a word twice', () => {
  assert.equal(spokenMatch('Die Mauer fiel 1989.', 'die Mauer'), 0.5);
  assert.equal(spokenMatch('ja ja', 'ja'), 0.5);
  assert.equal(spokenMatch('Hallo', ''), 0);
});

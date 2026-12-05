/**
 * Unit tests for the Satzbau checks: verb marks, tiles and order-aware comparison.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareWordOrder, parseMarked, plainSentence, tilesOf } from '../js/utils/word-order.js';

test('marks are parsed into verb and end segments and removed for checking', () => {
  const sentence = 'Sie *sagt*, dass sie gestern _angerufen hat_.';
  assert.deepEqual(parseMarked(sentence).filter((s) => s.role).map((s) => [s.text, s.role]), [['sagt', 'verb'], ['angerufen hat', 'end']]);
  assert.equal(plainSentence(sentence), 'Sie sagt, dass sie gestern angerufen hat.');
  assert.deepEqual(tilesOf('Wann *fährt* der Zug _ab_?'), ['Wann', 'fährt', 'der', 'Zug', 'ab']);
});

test('a built or typed sentence must match exactly (case, punctuation and umlaut spelling ignored)', () => {
  const sentence = 'Heute *gehe* ich ins Kino.';
  assert.ok(compareWordOrder(sentence, 'heute gehe ich ins kino').correct);
  const wrong = compareWordOrder(sentence, 'Heute ich gehe ins Kino');
  assert.equal(wrong.correct, false);
  assert.equal(wrong.orderOk, false);
  assert.deepEqual(wrong.marks.filter((m) => !m.ok).map((m) => m.word), ['gehe']);
  assert.ok(compareWordOrder('Ich *möchte* mit Karte _bezahlen_.', 'Ich moechte mit Karte bezahlen').correct);
});

test('speech may miss a small word, but never a verb or „nicht“, and order must be right', () => {
  const sentence = 'Ich *fahre* morgen mit dem Zug nach Berlin.';
  assert.ok(compareWordOrder(sentence, 'ich fahre morgen mit Zug nach Berlin', { tolerant: true }).correct);
  assert.ok(!compareWordOrder(sentence, 'ich fahre morgen mit Zug nach Berlin').correct);
  const weil = 'Ich *komme* nicht, weil ich krank _bin_.';
  assert.ok(!compareWordOrder(weil, 'ich komme nicht weil ich krank', { tolerant: true }).correct);
  assert.ok(!compareWordOrder(weil, 'ich komme weil ich krank bin', { tolerant: true }).correct);
  assert.ok(!compareWordOrder(weil, 'ich komme nicht weil ich bin krank', { tolerant: true }).correct);
  assert.ok(compareWordOrder('Ich *rufe* dich um sechs Uhr _an_.', 'ich rufe dich um 6 Uhr an', { tolerant: true }).correct);
});

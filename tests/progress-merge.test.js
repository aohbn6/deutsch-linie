/**
 * Unit tests for merging progress from two browsers (no browser needed).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyProgress, mergeProgress, normalizeProgress, sameProgress } from '../js/services/progress-merge.js';

const state = (overrides) => ({ ...emptyProgress(), ...overrides });

test('mastered steps and best scores from both browsers are kept', () => {
  const laptop = state({
    updatedAt: 100,
    sessions: { 'a21-1': { completed: { grammar: true }, bestScores: { grammar: 80, listening: 50 }, quizScores: {} } },
  });
  const phone = state({
    updatedAt: 200,
    sessions: {
      'a21-1': { completed: { listening: true }, bestScores: { grammar: 60, listening: 100 }, quizScores: { mixed: 70 } },
      'a21-2': { completed: { vocabulary: true }, bestScores: { vocabulary: 90 }, quizScores: {} },
    },
  });

  const merged = mergeProgress(laptop, phone);
  assert.deepEqual(merged.sessions['a21-1'].completed, { grammar: true, listening: true });
  assert.deepEqual(merged.sessions['a21-1'].bestScores, { grammar: 80, listening: 100 });
  assert.equal(merged.sessions['a21-1'].quizScores.mixed, 70);
  assert.equal(merged.sessions['a21-2'].completed.vocabulary, true);
});

test('study days are combined and review items keep the newest change', () => {
  const a = state({
    updatedAt: 10,
    activeDays: ['2026-12-01', '2026-12-02'],
    review: { 'der Wecker': { sessionId: 'a21-1', box: 1, due: '2026-12-02', at: 10 } },
  });
  const b = state({
    updatedAt: 20,
    activeDays: ['2026-12-02', '2026-12-03'],
    review: { 'der Wecker': { sessionId: 'a21-1', box: 3, due: '2026-12-06', at: 20 } },
  });

  const merged = mergeProgress(a, b);
  assert.deepEqual(merged.activeDays, ['2026-12-01', '2026-12-02', '2026-12-03']);
  assert.equal(merged.review['der Wecker'].box, 3);
  assert.equal(mergeProgress(b, a).review['der Wecker'].box, 3, 'merge order must not matter');
});

test('drafts keep the most recently edited text', () => {
  const merged = mergeProgress(
    state({ updatedAt: 5, drafts: { 'a21-1': { text: 'alt', at: 5 } } }),
    state({ updatedAt: 9, drafts: { 'a21-1': { text: 'neu', at: 9 } } }),
  );
  assert.equal(merged.drafts['a21-1'].text, 'neu');
});

test('a reset on one device wipes older progress everywhere', () => {
  const beforeReset = state({
    updatedAt: 100,
    sessions: { 'a21-1': { completed: { grammar: true }, bestScores: { grammar: 90 }, quizScores: {} } },
  });
  const afterReset = state({ updatedAt: 200, resetAt: 200 });

  const merged = mergeProgress(beforeReset, afterReset);
  assert.deepEqual(merged.sessions, {});
  assert.equal(merged.resetAt, 200);
});

test('progress made after a reset survives', () => {
  const reset = state({ updatedAt: 200, resetAt: 200 });
  const newWork = state({
    updatedAt: 300,
    resetAt: 200,
    sessions: { 'a21-1': { completed: { grammar: true }, bestScores: { grammar: 90 }, quizScores: {} } },
  });
  assert.equal(mergeProgress(reset, newWork).sessions['a21-1'].completed.grammar, true);
});

test('the device speed setting is never taken from the other copy', () => {
  const merged = mergeProgress(state({ slowSpeech: true, updatedAt: 1 }), state({ slowSpeech: false, updatedAt: 2 }));
  assert.equal(merged.slowSpeech, true);
  assert.ok(sameProgress(state({ slowSpeech: true }), state({ slowSpeech: false })));
});

test('first-version drafts (plain strings) are understood', () => {
  const merged = mergeProgress(state({ drafts: { 'a21-1': 'Hallo' } }), state());
  assert.equal(merged.drafts['a21-1'].text, 'Hallo');
});

test('Modultest results keep the best score and a pass is never lost', () => {
  const local = { tests: { a21: { best: 72, passed: true } }, updatedAt: 1 };
  const remote = { tests: { a21: { best: 81, passed: false }, a22: { best: 40, passed: false } }, updatedAt: 2 };
  const merged = mergeProgress(local, remote);
  assert.deepEqual(merged.tests, { a21: { best: 81, passed: true }, a22: { best: 40, passed: false } });
});

test('older saved progress without tests gets an empty test record', () => {
  assert.deepEqual(normalizeProgress({ sessions: {} }).tests, {});
});

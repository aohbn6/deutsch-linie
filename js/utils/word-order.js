/**
 * Word-order checking for the Satzbau trainer. Pure functions; tested in Node.
 *
 * Sentences mark verbs: *verb* = conjugated verb in position 2 (or 1),
 * _verb_ = verb parts at the end. These marks are used for colour only.
 */
import { normalizeAnswer } from './german.js';

const MARK = /\*([^*]+)\*|_([^_]+)_/g;

/** Splits a marked sentence into display segments: { text, role: 'verb' | 'end' | null }. */
export function parseMarked(sentence) {
  const segments = [];
  let last = 0;
  for (const match of sentence.matchAll(MARK)) {
    if (match.index > last) segments.push({ text: sentence.slice(last, match.index), role: null });
    segments.push({ text: match[1] ?? match[2], role: match[1] ? 'verb' : 'end' });
    last = match.index + match[0].length;
  }
  if (last < sentence.length) segments.push({ text: sentence.slice(last), role: null });
  return segments;
}

/** The sentence without marks. */
export const plainSentence = (sentence) => sentence.replace(MARK, (_, verb, end) => verb ?? end);

const NUMBER_WORDS = { eins: '1', zwei: '2', drei: '3', vier: '4', fünf: '5', fuenf: '5', sechs: '6', sieben: '7', acht: '8', neun: '9', zehn: '10', elf: '11', zwoelf: '12' };

/** Normalised words for comparison: case, punctuation and umlaut spelling are ignored. */
export function wordsOf(text) {
  return normalizeAnswer(String(text).replace(/[,.!?;:„“"«»–—-]/g, ' '))
    .split(' ')
    .filter(Boolean)
    .map((word) => NUMBER_WORDS[word] ?? word);
}

/** The words as they are shown on the tap-to-build tiles (original spelling, no punctuation). */
export function tilesOf(sentence) {
  return plainSentence(sentence).replace(/[,.!?]/g, ' ').split(/\s+/).filter(Boolean);
}

/** Positions of the longest common subsequence of a and b, as a boolean mask over b. */
function lcsMask(a, b) {
  const table = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) {
      table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const mask = new Array(b.length).fill(false);
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      mask[j] = true;
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) i += 1;
    else j += 1;
  }
  return mask;
}

/**
 * Compares an answer with the expected sentence.
 * @param {string} expected  marked or plain sentence
 * @param {string} answer    what the learner built, typed or said
 * @param {{ tolerant?: boolean }} options  tolerant = speech: a few unrecognised words are allowed,
 *   but every recognised word must be in the right order
 * @returns {{ correct: boolean, orderOk: boolean, coverage: number, verbsHeard: boolean,
 *   marks: Array<{ word: string, ok: boolean }>, missing: string[] }}
 */
export function compareWordOrder(expected, answer, { tolerant = false } = {}) {
  const target = wordsOf(plainSentence(expected));
  const given = wordsOf(answer);

  // Words of the answer that belong to the sentence (each expected word used once).
  const pool = new Map();
  for (const word of target) pool.set(word, (pool.get(word) ?? 0) + 1);
  const known = [];
  for (const word of given) {
    if ((pool.get(word) ?? 0) > 0) {
      known.push(word);
      pool.set(word, pool.get(word) - 1);
    }
  }
  const missing = [...pool.entries()].flatMap(([word, count]) => new Array(count).fill(word));

  // Order check: the known words must appear in the same order as in the sentence.
  const used = new Map();
  for (const word of known) used.set(word, (used.get(word) ?? 0) + 1);
  const expectedKnown = target.filter((word) => {
    const left = used.get(word) ?? 0;
    if (left === 0) return false;
    used.set(word, left - 1);
    return true;
  });
  const orderOk = expectedKnown.join(' ') === known.join(' ');
  const coverage = target.length ? known.length / target.length : 0;
  const exact = target.join(' ') === given.join(' ');

  const mask = lcsMask(target, given);
  const marks = given.map((word, index) => ({ word, ok: mask[index] }));

  // In speech mode a few small words may be missed by the recogniser – but never the verbs or „nicht“.
  const verbWords = [
    ...parseMarked(expected).filter((segment) => segment.role).flatMap((segment) => wordsOf(segment.text)),
    ...target.filter((word) => word === 'nicht'),
  ];
  const missingCount = new Map();
  for (const word of missing) missingCount.set(word, (missingCount.get(word) ?? 0) + 1);
  const verbsHeard = verbWords.every((word) => !missingCount.get(word));

  const correct = exact
    || (tolerant && orderOk && verbsHeard && coverage >= 0.8 && given.length <= target.length + 2);
  return { correct, orderOk, coverage, marks, missing, verbsHeard };
}

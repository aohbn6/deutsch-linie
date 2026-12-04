/**
 * Text helpers for German content: articles, answer checking, sentence splitting.
 */

const ARTICLE_PATTERN = /^(der|die|das) /;

/**
 * Returns the grammatical gender marker of a vocabulary entry:
 * 'der' | 'die' | 'das' | 'plural' | '' (verbs, adjectives, phrases).
 */
export function genderOf(entry) {
  const match = ARTICLE_PATTERN.exec(entry.word);
  if (!match) return '';
  if (match[1] === 'die' && /Pl\./.test(entry.forms)) return 'plural';
  return match[1];
}

export function isNoun(entry) {
  return ['der', 'die', 'das'].includes(genderOf(entry));
}

export function withoutArticle(word) {
  return word.replace(ARTICLE_PATTERN, '');
}

/**
 * Normalises learner input so that small differences do not count as errors:
 * case, punctuation, extra spaces and umlaut spellings (ae/oe/ue/ss).
 */
export function normalizeAnswer(text) {
  return String(text)
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[.,!?;:„“"'»«]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isAcceptedAnswer(input, acceptedAnswers) {
  const normalized = normalizeAnswer(input);
  return acceptedAnswers.some((answer) => normalizeAnswer(answer) === normalized);
}

/** Splits a text into sentences, keeping the final punctuation. */
export function splitSentences(text) {
  return (text.match(/[^.!?]+[.!?]+["“]?/g) ?? []).map((sentence) => sentence.trim());
}

const DICTATION_MIN_WORDS = 5;
const DICTATION_MAX_WORDS = 13;

/** Picks two medium-length sentences (skipping the first) for the listening dictation. */
export function pickDictationSentences(text) {
  return splitSentences(text)
    .filter((sentence) => {
      const words = sentence.split(' ').length;
      return words >= DICTATION_MIN_WORDS && words <= DICTATION_MAX_WORDS;
    })
    .slice(1, 3);
}

export function countWords(text) {
  return (text.match(/\S+/g) ?? []).length;
}

/** Gap markers in dialogue lines are written as {word}. */
export const GAP_PATTERN = /\{([^}]+)\}/g;

export function removeGapMarkers(text) {
  return text.replace(/[{}]/g, '');
}

export function gapsIn(text) {
  return [...text.matchAll(GAP_PATTERN)].map((match) => match[1]);
}

const NUMBER_WORDS = {
  null: '0', eins: '1', ein: '1', zwei: '2', drei: '3', vier: '4', fünf: '5', fuenf: '5', sechs: '6',
  sieben: '7', acht: '8', neun: '9', zehn: '10', elf: '11', zwölf: '12', zwoelf: '12',
};

function spokenWords(text) {
  return normalizeAnswer(text.replace(/[–—-]/g, ' ').replace(/[()]/g, ''))
    .split(' ')
    .filter(Boolean)
    .map((word) => NUMBER_WORDS[word] ?? word);
}

/**
 * Share (0–1) of the expected words that speech recognition heard.
 * Word order is ignored; recognisers write numbers as digits, so number words count as digits.
 */
export function spokenMatch(expected, heard) {
  const target = spokenWords(expected);
  if (target.length === 0) return 0;
  const pool = new Map();
  for (const word of spokenWords(heard)) pool.set(word, (pool.get(word) ?? 0) + 1);
  let hits = 0;
  for (const word of target) {
    const left = pool.get(word) ?? 0;
    if (left > 0) {
      hits += 1;
      pool.set(word, left - 1);
    }
  }
  return hits / target.length;
}

/** Strong-verb drill: accepts any listed alternative ("a / b"); a leading er/sie/es may be typed. */
export function isVerbFormCorrect(input, expected) {
  const typed = normalizeAnswer(input).replace(/^(er|sie|es|man) /, '');
  return expected.split(' / ').some((form) => normalizeAnswer(form) === typed);
}

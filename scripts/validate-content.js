/**
 * Checks every session in data/levels against the content rules in docs/CONTENT.md.
 * Exits with code 1 if any rule is broken.
 *
 * Usage: npm run validate
 */
import { LEVELS } from '../js/config.js';
import { SESSIONS } from '../data/index.js';
import { STRANDS, courseOrder } from '../data/curriculum.js';
import { countWords, gapsIn, pickDictationSentences, splitSentences } from '../js/utils/german.js';

const RULES = {
  sessionsPerLevel: { default: 12, beruf: 10 },
  minVocabulary: 10,
  minNouns: 3,
  minExamples: 4,
  minExercises: 6,
  quizLength: 5,
  minListeningQuestions: 4,
  minDictationSentences: 2,
  minDialogueGaps: 5,
  objectivesPerSession: 3,
  minReadingQuestions: 4,
  minReadingWords: { A2: 80, B1: 85 }, // short practice texts; the exam's own texts are longer
  minSpeakingPoints: 3,
  minSpeakingPhrases: 3,
  minModelAnswerWords: 50,
};

const CEFR_VALUES = ['A2', 'A2/B1', 'B1', 'B1/B2', 'B2'];
const FOCUS_VALUES = ['productive', 'receptive'];

const errors = [];
const fail = (session, message) => errors.push(`${session.id}: ${message}`);

function checkQuestion(session, where, question) {
  const { prompt, options, answer } = question;
  if (!prompt || !Array.isArray(options) || options.length < 2) {
    fail(session, `${where}: question needs a prompt and at least two options`);
  } else if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) {
    fail(session, `${where}: answer index ${answer} is out of range for "${prompt}"`);
  } else if (new Set(options).size !== options.length) {
    fail(session, `${where}: duplicate options in "${prompt}"`);
  }
}

function checkSession(session) {
  const required = ['id', 'level', 'number', 'title', 'theme', 'grammarTopic', 'cefr', 'grammarFocus', 'domain',
    'examFocus', 'checkpoint', 'objectives', 'vocabulary', 'grammar', 'listening', 'reading', 'writing', 'dialogue',
    'speaking', 'quizzes'];
  for (const key of required) {
    if (session[key] === undefined) fail(session, `missing field "${key}"`);
  }
  if (!LEVELS[session.level]) fail(session, `unknown level "${session.level}"`);
  if (session.id !== `${session.level}-${session.number}`) fail(session, 'id must be "<level>-<number>"');

  // Curriculum metadata
  if (!CEFR_VALUES.includes(session.cefr)) fail(session, `cefr must be one of ${CEFR_VALUES.join(', ')}`);
  if (!FOCUS_VALUES.includes(session.grammarFocus)) fail(session, 'grammarFocus must be productive or receptive');
  if (session.grammarFocus === 'receptive' && session.cefr === 'A2') fail(session, 'an A2 structure cannot be receptive-only');
  if (session.objectives?.length !== RULES.objectivesPerSession) {
    fail(session, `needs exactly ${RULES.objectivesPerSession} objectives`);
  }
  for (const objective of session.objectives ?? []) {
    if (!/^Ich (kann|erkenne)\b/.test(objective)) fail(session, `objective must be a can-do statement: "${objective}"`);
  }
  if (!/^(Goethe (A2|B1)|Beruf) · /.test(session.examFocus)) fail(session, 'examFocus must name a Goethe A2/B1 exam part (or „Beruf · …“)');

  // Vocabulary
  const { vocabulary } = session;
  if (vocabulary.length < RULES.minVocabulary) fail(session, `only ${vocabulary.length} vocabulary entries`);
  for (const entry of vocabulary) {
    for (const key of ['word', 'forms', 'english', 'example']) {
      if (typeof entry[key] !== 'string') fail(session, `vocabulary "${entry.word}" lacks "${key}"`);
    }
  }
  const nouns = vocabulary.filter((entry) => /^(der|die|das) /.test(entry.word) && !/Pl\./.test(entry.forms));
  if (nouns.length < RULES.minNouns) fail(session, `only ${nouns.length} nouns (article game needs ${RULES.minNouns})`);

  // Grammar
  const { grammar } = session;
  if (grammar.examples.length < RULES.minExamples) fail(session, 'too few grammar examples');
  if (grammar.exercises.length < RULES.minExercises) fail(session, 'too few grammar exercises');
  for (const exercise of grammar.exercises) {
    if (!exercise.sentence.includes('___')) fail(session, `exercise without gap: "${exercise.sentence}"`);
    if (!exercise.answers?.length) fail(session, `exercise without answer: "${exercise.sentence}"`);
  }
  for (const row of grammar.table.rows) {
    if (row.length !== grammar.table.headers.length) fail(session, 'grammar table row has wrong number of cells');
  }

  // Listening
  const { listening } = session;
  if (listening.questions.length < RULES.minListeningQuestions) fail(session, 'too few listening questions');
  listening.questions.forEach((question) => checkQuestion(session, 'listening', question));
  if (splitSentences(listening.text).join(' ').length < listening.text.length * 0.95) {
    fail(session, 'listening text contains text that sentence splitting would drop');
  }
  if (pickDictationSentences(listening.text).length < RULES.minDictationSentences) {
    fail(session, 'listening text has too few medium-length sentences for the dictation');
  }

  // Reading: an exam-style text of level-appropriate length
  const { reading } = session;
  if (reading) {
    if (!/^(Goethe (A2|B1) · Lesen Teil \d|Beruf · Lesen)/.test(reading.examPart)) fail(session, 'reading.examPart must name a Goethe Lesen part (or „Beruf · Lesen …“)');
    if (!reading.title || !reading.textType) fail(session, 'reading needs a title and a textType');
    const band = session.level.startsWith('a') ? 'A2' : 'B1';
    const words = countWords(reading.text);
    if (words < RULES.minReadingWords[band]) {
      fail(session, `reading text has ${words} words, below ${RULES.minReadingWords[band]} for ${band}`);
    }
    if (reading.questions.length < RULES.minReadingQuestions) fail(session, 'too few reading questions');
    reading.questions.forEach((question) => checkQuestion(session, 'reading', question));
  }

  // Speaking: an exam-style task with points, phrases and a model answer
  const { speaking } = session;
  if (speaking) {
    if (!/^(Goethe (A2|B1) · Sprechen Teil \d|Beruf · Sprechen)/.test(speaking.examPart)) fail(session, 'speaking.examPart must name a Goethe Sprechen part (or „Beruf · Sprechen …“)');
    if (!speaking.task) fail(session, 'speaking needs a task');
    if (speaking.points.length < RULES.minSpeakingPoints) fail(session, 'too few speaking points');
    if (speaking.phrases.length < RULES.minSpeakingPhrases) fail(session, 'too few speaking phrases');
    const modelWords = countWords(speaking.modelAnswer);
    if (modelWords < RULES.minModelAnswerWords) {
      fail(session, `speaking model answer has ${modelWords} words, below ${RULES.minModelAnswerWords}`);
    }
  }

  // Writing: every checklist pattern must compile and the model text must satisfy all of them
  const { writing } = session;
  if (writing.wordRange.min >= writing.wordRange.max) fail(session, 'writing word range is invalid');
  const modelWords = countWords(writing.modelText);
  if (modelWords < writing.wordRange.min) {
    fail(session, `model text has ${modelWords} words, below the minimum of ${writing.wordRange.min}`);
  }
  for (const item of writing.checklist) {
    let pattern;
    try {
      pattern = new RegExp(item.pattern, 'i');
    } catch {
      fail(session, `invalid checklist pattern for "${item.label}"`);
      continue;
    }
    if (!pattern.test(writing.modelText)) fail(session, `model text does not meet checklist item "${item.label}"`);
  }

  // Dialogue
  const gapCount = session.dialogue.lines.reduce((sum, line) => sum + gapsIn(line.german).length, 0);
  if (gapCount < RULES.minDialogueGaps) fail(session, `dialogue has only ${gapCount} gaps`);

  // Quizzes
  for (const quizId of ['grammar', 'mixed']) {
    const questions = session.quizzes[quizId];
    if (questions.length < RULES.quizLength) fail(session, `${quizId} quiz has fewer than ${RULES.quizLength} questions`);
    questions.forEach((question) => checkQuestion(session, `${quizId} quiz`, question));
  }
}

const ids = new Set();
for (const session of SESSIONS) {
  if (ids.has(session.id)) fail(session, 'duplicate id');
  ids.add(session.id);
  checkSession(session);
}

for (const levelId of Object.keys(LEVELS)) {
  const count = SESSIONS.filter((session) => session.level === levelId).length;
  const expected = RULES.sessionsPerLevel[levelId] ?? RULES.sessionsPerLevel.default;
  if (count !== expected) errors.push(`${levelId}: expected ${expected} sessions, found ${count}`);
}

// Strands: full coverage and ascending course order
const inStrand = new Set(STRANDS.flatMap((strand) => strand.sessions));
for (const session of SESSIONS) {
  if (!inStrand.has(session.id)) fail(session, 'is not part of any grammar strand (data/curriculum.js)');
}
for (const strand of STRANDS) {
  strand.sessions.forEach((id, index) => {
    if (courseOrder(id) === undefined) errors.push(`strand ${strand.id}: unknown session ${id}`);
    else if (index > 0 && courseOrder(id) <= courseOrder(strand.sessions[index - 1])) {
      errors.push(`strand ${strand.id}: ${id} comes before ${strand.sessions[index - 1]} in the course`);
    }
  });
}
for (const levelId of Object.keys(LEVELS)) {
  const last = SESSIONS.filter((session) => session.level === levelId).at(-1);
  if (last && !last.checkpoint) errors.push(`${levelId}: the last session must be a checkpoint (Modulabschluss)`);
}

// Strong-verb list: complete rows, no duplicates, Perfekt with hat/ist
const { VERBS } = await import('../data/verbs.js');
const verbNames = new Set();
for (const verb of VERBS) {
  const where = `verbs: ${verb.infinitive}`;
  if (verbNames.has(verb.infinitive)) errors.push(`${where} is listed twice`);
  verbNames.add(verb.infinitive);
  if (!verb.past || !verb.perfect || !verb.english || !['A2', 'B1'].includes(verb.level)) errors.push(`${where} has an incomplete row`);
  for (const form of verb.perfect.split(' / ')) {
    if (!/^(hat|ist) /.test(form)) errors.push(`${where}: Perfekt must start with hat or ist`);
  }
}

// Alltagsdeutsch: complete phrases, known registers, unique phrases, dialogues with both versions
const { REGISTERS, SITUATIONS, SPOKEN_GRAMMAR } = await import('../data/everyday.js');
const phraseTexts = new Set();
for (const situation of SITUATIONS) {
  const where = `alltag/${situation.id}`;
  if (situation.phrases.length < 8) errors.push(`${where}: needs at least 8 phrases`);
  for (const phrase of situation.phrases) {
    if (!phrase.spoken || !phrase.meaning || !phrase.english) errors.push(`${where}: incomplete phrase ${phrase.spoken}`);
    if (!REGISTERS[phrase.register]) errors.push(`${where}: unknown register ${phrase.register}`);
    if (phraseTexts.has(phrase.spoken)) errors.push(`${where}: phrase listed twice: ${phrase.spoken}`);
    phraseTexts.add(phrase.spoken);
  }
  if (new Set(situation.phrases.map((phrase) => phrase.meaning)).size < 3) errors.push(`${where}: quiz needs 3 different meanings`);
  if (situation.dialogue.length < 4) errors.push(`${where}: dialogue needs at least 4 lines`);
  for (const line of situation.dialogue) {
    if (!line.speaker || !line.spoken || !line.standard || !line.english) errors.push(`${where}: incomplete dialogue line`);
  }
}
for (const item of SPOKEN_GRAMMAR) {
  if (!item.title || !item.explanation || !item.spoken || !item.written) errors.push(`alltag/grammar: incomplete item ${item.title}`);
}

// Satzbau: every sentence marks its verb, hints fit the sentence, examples are marked
const { PATTERNS } = await import('../data/word-order.js');
const { parseMarked, plainSentence, wordsOf } = await import('../js/utils/word-order.js');
let wordOrderSentences = 0;
for (const pattern of PATTERNS) {
  const where = `satzbau/${pattern.id}`;
  if (!pattern.title || !pattern.rule || pattern.examples.length < 1) errors.push(`${where}: needs title, rule and examples`);
  if (pattern.sentences.length < 6) errors.push(`${where}: needs at least 6 sentences`);
  for (const sentence of [...pattern.sentences.map((item) => item.de), ...pattern.examples]) {
    if (!parseMarked(sentence).some((segment) => segment.role === 'verb')) errors.push(`${where}: no *verb* marked in „${sentence}“`);
    if (/[*_]/.test(plainSentence(sentence))) errors.push(`${where}: unbalanced mark in „${sentence}“`);
  }
  for (const sentence of pattern.sentences) {
    wordOrderSentences += 1;
    const plain = plainSentence(sentence.de);
    if (!sentence.en) errors.push(`${where}: missing English for „${plain}“`);
    if (sentence.start && !plain.startsWith(sentence.start)) errors.push(`${where}: „${plain}“ does not start with „${sentence.start}“`);
    if (sentence.use && !wordsOf(plain).includes(wordsOf(sentence.use)[0])) errors.push(`${where}: „${plain}“ does not use „${sentence.use}“`);
  }
}

const vocabularyCount = SESSIONS.reduce((sum, session) => sum + session.vocabulary.length, 0);

if (errors.length > 0) {
  console.error(`✗ ${errors.length} content problem(s):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ ${SESSIONS.length} sessions, ${vocabularyCount} words, ${VERBS.length} strong verbs, ${phraseTexts.size} everyday phrases, ${wordOrderSentences} word-order sentences — all content rules pass`);

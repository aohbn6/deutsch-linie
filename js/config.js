/**
 * Static configuration: levels, session steps and storage keys.
 */

export const LEVELS = {
  a21: {
    name: 'A2.1',
    color: '#f2c14e',
    title: 'Alltag erzählen',
    description: 'Talk about your past, your home, health, work and free time.',
    canDo: [
      'Tell what happened yesterday or last year',
      'Give reasons with weil and opinions with dass',
      'Describe and compare things, people and places',
    ],
  },
  a22: {
    name: 'A2.2',
    color: '#5cc2a8',
    title: 'Sicher im Alltag',
    description: 'Handle real situations: flat hunting, the bank, the doctor, the office.',
    canDo: [
      'Describe people and things with relative clauses',
      'Give advice and talk about wishes with würde/hätte/wäre',
      'Explain goals and purposes (um … zu, damit)',
    ],
  },
  b11: {
    name: 'B1.1',
    color: '#ef7d5e',
    title: 'Meinung & Erfahrung',
    description: 'Talk about experiences, media, society and the future in connected speech.',
    canDo: [
      'Narrate events in order with Plusquamperfekt',
      'Use the passive in work and news contexts',
      'Argue with two-part connectors and obwohl/trotzdem',
    ],
  },
  b12: {
    name: 'B1.2',
    color: '#8aa8ff',
    title: 'Fit für B1',
    description: 'Discuss abstract topics, report what others say and get ready for the B1 exam.',
    canDo: [
      'Report statements with Konjunktiv I',
      'Write formal letters and e-mails with confidence',
      'Handle all four parts of the B1 exam',
    ],
  },
};

export const LEVEL_ORDER = Object.keys(LEVELS);

/** The seven parts of every session, in teaching order. */
export const STEPS = [
  { id: 'vocabulary', label: 'Wortschatz', summary: 'Word cards with audio, gender colours and flashcards' },
  { id: 'grammar', label: 'Grammatik', summary: 'Rule, table, examples and a typing drill' },
  { id: 'listening', label: 'Hören', summary: 'Listen normal or slow, answer, then take dictation' },
  { id: 'writing', label: 'Schreiben', summary: 'A real task with live checklist and model text' },
  { id: 'dialogue', label: 'Dialog', summary: 'Fill the gaps, then role-play one speaker' },
  { id: 'quiz', label: 'Quiz ×3', summary: 'Vocabulary, grammar and a mixed quiz' },
  { id: 'games', label: 'Spiele', summary: 'Memory, der-die-das, word salad, sentence builder, hear & type' },
];

export const QUIZZES = [
  { id: 'vocabulary', label: 'Quiz 1 · Wortschatz' },
  { id: 'grammar', label: 'Quiz 2 · Grammatik' },
  { id: 'mixed', label: 'Quiz 3 · Gemischt' },
];

export const STORAGE_KEY = 'deutsch-linie:progress:v2';
export const LEGACY_STORAGE_KEY = 'dlinie-v1';

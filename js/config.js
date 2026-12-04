/**
 * Static configuration: levels, session steps and storage keys.
 */

/**
 * Levels follow the CEFR split used in most DaF courses: A2 and B1 are each
 * divided into two halves. `cefrBand` is the global CEFR level and `canDo`
 * lists the key outcomes of the half-level.
 */
export const LEVELS = {
  a21: {
    name: 'A2.1',
    cefrBand: 'A2',
    color: '#f2c14e',
    title: 'Alltag erzählen',
    description: 'Elementary use: routine situations, past events, home, health, work and free time.',
    canDo: [
      'Über Vergangenes sprechen (Perfekt, Präteritum von sein/haben/Modalverben)',
      'Gründe und Meinungen angeben (weil, dass) und Bedingungen nennen (wenn)',
      'Dinge, Orte und Personen beschreiben und vergleichen',
    ],
  },
  a22: {
    name: 'A2.2',
    cefrBand: 'A2 → B1',
    color: '#5cc2a8',
    title: 'Sicher im Alltag',
    description: 'Completes A2 and bridges to B1: offices, flat hunting, applications, money.',
    canDo: [
      'Personen und Dinge mit Relativsätzen genauer beschreiben',
      'Ratschläge und Wünsche im Konjunktiv II formulieren',
      'Ziele, Zeitabläufe und Vorgänge ausdrücken (um … zu, als/wenn, Präteritum, Passiv)',
    ],
  },
  b11: {
    name: 'B1.1',
    cefrBand: 'B1',
    color: '#ef7d5e',
    title: 'Meinung & Erfahrung',
    description: 'Independent use: connected texts about experiences, media, work and society.',
    canDo: [
      'Erlebnisse zusammenhängend und in zeitlicher Reihenfolge erzählen',
      'Nachrichten und Berichte mit Passiv verstehen und selbst formulieren',
      'Argumente abwägen (obwohl, trotzdem, sowohl … als auch)',
    ],
  },
  b12: {
    name: 'B1.2',
    cefrBand: 'B1 (mit B2-Ausblick)',
    color: '#8aa8ff',
    title: 'Fit für B1',
    description: 'Consolidates B1 and prepares the Goethe/ÖSD B1 exam; marked B2 topics are for recognition.',
    canDo: [
      'Hypothesen, Wünsche und Bedauern im Konjunktiv II ausdrücken',
      'Formelle und informelle Texte im passenden Register schreiben',
      'Alle vier Teile der B1-Prüfung sicher bearbeiten',
    ],
  },
  beruf: {
    name: 'Beruf',
    cefrBand: 'B1 (mit B2-Elementen)',
    color: '#c792ea',
    title: 'Deutsch für den Beruf',
    description: 'Job search and the first weeks at work: job ads, CV, cover letter, interviews, contract, team, technical reports and meetings. Can run in parallel from B1.1.',
    canDo: [
      'Stellenanzeigen verstehen und eine vollständige Bewerbung schreiben',
      'Ein Vorstellungsgespräch sicher führen, auch über Gehalt und Vertrag',
      'Im Team, in Meetings und in technischen Berichten angemessen kommunizieren',
    ],
    parallel: true,
  },
};

export const LEVEL_ORDER = Object.keys(LEVELS);

/** The A2→B1 course in order; parallel lines (Beruf) are not part of this path. */
export const MAIN_LEVELS = LEVEL_ORDER.filter((id) => !LEVELS[id].parallel);

/**
 * The nine parts of every session, in teaching order.
 * The order follows an input-before-output cycle and covers all four exam skills:
 * vocabulary is pre-taught, the listening and reading texts present the topic and
 * the grammar in context, the grammar step focuses on form, the dialogue gives
 * guided practice, speaking and writing are free production, the quizzes check
 * learning and the games consolidate it.
 */
export const STEPS = [
  { id: 'vocabulary', label: 'Wortschatz', phase: 'Vorentlastung', summary: 'Word cards with audio, gender colours and flashcards' },
  { id: 'listening', label: 'Hören', phase: 'Input', summary: 'Listen normal or slow, answer, then take dictation' },
  { id: 'reading', label: 'Lesen', phase: 'Input', summary: 'An exam-style text with comprehension questions' },
  { id: 'grammar', label: 'Grammatik', phase: 'Formfokus', summary: 'Rule, table, examples and a typing drill' },
  { id: 'dialogue', label: 'Dialog', phase: 'Gelenkte Übung', summary: 'Fill the gaps, then role-play one speaker' },
  { id: 'speaking', label: 'Sprechen', phase: 'Mündliche Produktion', summary: 'Repeat after the model, then record an exam task' },
  { id: 'writing', label: 'Schreiben', phase: 'Schriftliche Produktion', summary: 'A real task with live checklist and model text' },
  { id: 'quiz', label: 'Quiz ×3', phase: 'Lernkontrolle', summary: 'Vocabulary, grammar and a mixed quiz' },
  { id: 'games', label: 'Spiele', phase: 'Festigung', summary: 'Memory, der-die-das, word salad, sentence builder, hear & type' },
];

/**
 * Minimum score (percent) for a step to count as mastered.
 * A step is only ticked when its best result reaches this value.
 */
export const MASTERY = {
  vocabulary: 70, // known on first try in the flashcard check
  listening: 75, // comprehension questions
  reading: 75, // comprehension questions
  grammar: 65, // gap-fill drill
  dialogue: 60, // gap-fill; completing the role-play counts as 100
  speaking: 70, // half repetition accuracy, half exam-task self-check
  writing: 80, // checklist items met, and the minimum word count reached
  quiz: 60, // each of the three quizzes
  games: 0, // finishing any game
};

/**
 * End-of-level mock exam (Modultest). Pass mark as in the Goethe exams: 60 %.
 * Sections are drawn at random from all sessions of the level.
 */
export const LEVEL_TEST = {
  passMark: 60,
  vocabularyQuestions: 10,
  readingTexts: 2,
  listeningTexts: 1,
};

/** Spaced-repetition intervals in days for review boxes 1–5. */
export const REVIEW_INTERVALS = [0, 1, 3, 7, 14];

export const QUIZZES = [
  { id: 'vocabulary', label: 'Quiz 1 · Wortschatz' },
  { id: 'grammar', label: 'Quiz 2 · Grammatik' },
  { id: 'mixed', label: 'Quiz 3 · Gemischt' },
];

export const STORAGE_KEY = 'deutsch-linie:progress:v2';
export const LEGACY_STORAGE_KEY = 'dlinie-v1';

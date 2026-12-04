/**
 * Step 6 – three quizzes: vocabulary (generated from the word list),
 * grammar and mixed (both from the course content).
 */
import { MASTERY, QUIZZES } from '../../config.js';
import { registerActions } from '../../core/actions.js';
import { sessionContext, saveQuizResult, renderPanel, reviewLater } from '../../core/session-context.js';
import { quizScore } from '../../services/progress.js';
import { $, escapeHtml, list } from '../../utils/dom.js';
import { genderOf, isNoun, withoutArticle } from '../../utils/german.js';
import { pickRandom, shuffle } from '../../utils/random.js';

const ARTICLES = ['der', 'die', 'das'];

/** Builds 10 questions from the session's vocabulary. */
export function generateVocabularyQuiz(vocabulary) {
  const english = vocabulary.map((entry) => entry.english);
  const german = vocabulary.map((entry) => entry.word);
  const distractors = (pool, correct) => pickRandom(pool.filter((item) => item !== correct), 3);

  const meaning = pickRandom(vocabulary, 4).map((entry) => ({
    prompt: `Was bedeutet „${entry.word}“?`,
    options: [entry.english, ...distractors(english, entry.english)],
    answer: 0,
    entry,
  }));
  const translation = pickRandom(vocabulary, 3).map((entry) => ({
    prompt: `Wie sagt man „${entry.english}“ auf Deutsch?`,
    options: [entry.word, ...distractors(german, entry.word)],
    answer: 0,
    entry,
  }));
  const articles = pickRandom(vocabulary.filter(isNoun), 3).map((entry) => ({
    prompt: `Welcher Artikel? ___ ${withoutArticle(entry.word)}`,
    options: ARTICLES,
    answer: ARTICLES.indexOf(genderOf(entry)),
    entry,
  }));

  return shuffle([...meaning, ...translation, ...articles]);
}

/** Shuffles answer options, except where order carries meaning (der/die/das, two-option questions). */
export function shuffleOptions(question) {
  const keepOrder = question.options.length === 2 || question.options[0] === 'der';
  const options = question.options.map((text, index) => ({ text, correct: index === question.answer }));
  const ordered = keepOrder ? options : shuffle(options);
  return {
    prompt: question.prompt,
    options: ordered.map((option) => option.text),
    answer: ordered.findIndex((option) => option.correct),
    entry: question.entry ?? null,
  };
}

let quiz = null;

function startQuiz(session, quizId) {
  const questions = quizId === 'vocabulary'
    ? generateVocabularyQuiz(session.vocabulary)
    : session.quizzes[quizId];
  quiz = { sessionId: session.id, quizId, questions: questions.map(shuffleOptions), index: 0, correct: 0, selected: null, mistakes: [] };
}

function renderResult() {
  const percent = Math.round((quiz.correct / quiz.questions.length) * 100);
  let verdict = 'Wiederhole die Station und versuch es noch einmal.';
  if (percent >= 80) verdict = 'Ausgezeichnet!';
  else if (percent >= 60) verdict = 'Gut gemacht — noch ein bisschen üben.';

  const review = list(quiz.mistakes, (mistake) => `
    <div class="question-card">
      <p>${escapeHtml(mistake.prompt)}</p>
      <span class="text-wrong">Deine Antwort: ${escapeHtml(mistake.given)}</span><br>
      <span class="text-correct">Richtig: ${escapeHtml(mistake.expected)}</span>
    </div>`);

  return `
    <div class="quiz-card center">
      <div class="score">${percent}%</div>
      <p>${quiz.correct} von ${quiz.questions.length} richtig. ${verdict}</p>
      <p class="hint">${percent >= MASTERY.quiz ? 'Bestanden ✓' : `Zum Bestehen brauchst du mindestens ${MASTERY.quiz} %.`}
        Der Quiz-Teil ist abgeschlossen, wenn alle drei Quizze bestanden sind.</p>
      <div class="align-left">${review}</div>
      <button class="button button-ink" data-action="quiz-restart">Nochmal versuchen</button>
    </div>`;
}

function renderQuestion() {
  const question = quiz.questions[quiz.index];
  const answered = quiz.selected !== null;

  const optionClass = (index) => {
    if (!answered) return '';
    if (index === question.answer) return 'is-right';
    return index === quiz.selected ? 'is-wrong' : '';
  };
  const options = list(question.options, (option, index) => `
    <button class="option ${optionClass(index)}" data-action="quiz-answer" data-option="${index}" ${answered ? 'disabled' : ''}>
      ${escapeHtml(option)}
    </button>`);

  const feedback = answered
    ? `<div class="row row-between">
         <b class="${quiz.selected === question.answer ? 'text-correct' : 'text-wrong'}">
           ${quiz.selected === question.answer ? 'Richtig!' : 'Leider falsch.'}
         </b>
         <button class="button button-ink" data-action="quiz-next">Weiter ›</button>
       </div>`
    : '';

  return `
    <div class="quiz-card">
      <div class="progress-bar"><i style="width:${(quiz.index / quiz.questions.length) * 100}%"></i></div>
      <div class="counter">Frage ${quiz.index + 1} / ${quiz.questions.length}</div>
      <div class="quiz-prompt">${escapeHtml(question.prompt)}</div>
      <div class="options">${options}</div>
      ${feedback}
    </div>`;
}

const renderCurrent = () => (quiz.index >= quiz.questions.length ? renderResult() : renderQuestion());

export function render(session, mode = 'vocabulary') {
  if (!quiz || quiz.sessionId !== session.id || quiz.quizId !== mode) startQuiz(session, mode);

  const tabs = list(QUIZZES, ({ id, label }) => {
    const best = quizScore(session.id, id);
    return `
      <button class="button button-small ${id === mode ? 'button-ink' : 'button-outline'}" data-action="set-mode" data-mode="${id}">
        ${label}${best !== undefined ? ` · ${best}%` : ''}
      </button>`;
  });

  return `
    <h2>Drei Quizze</h2>
    <div class="row">${tabs}</div>
    <div id="quiz">${renderCurrent()}</div>`;
}

registerActions({
  'quiz-answer'(button) {
    const question = quiz.questions[quiz.index];
    quiz.selected = Number(button.dataset.option);
    if (quiz.selected === question.answer) {
      quiz.correct += 1;
    } else {
      if (question.entry) reviewLater(question.entry);
      quiz.mistakes.push({
        prompt: question.prompt,
        given: question.options[quiz.selected],
        expected: question.options[question.answer],
      });
    }
    $('#quiz').innerHTML = renderCurrent();
  },
  'quiz-next'() {
    quiz.index += 1;
    quiz.selected = null;
    if (quiz.index >= quiz.questions.length) {
      saveQuizResult(quiz.quizId, Math.round((quiz.correct / quiz.questions.length) * 100));
      renderPanel();
      return;
    }
    $('#quiz').innerHTML = renderCurrent();
  },
  'quiz-restart'() {
    startQuiz(sessionContext.session, quiz.quizId);
    renderPanel();
  },
});

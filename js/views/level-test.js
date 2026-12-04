/**
 * Modultest: an end-of-level mock exam, drawn at random from all sessions of the level.
 *   Teil 1 Wortschatz – multiple choice from the level's word list
 *   Teil 2 Grammatik  – one typed gap exercise per session
 *   Teil 3 Lesen      – two reading texts with their questions
 *   Teil 4 Hören      – one listening text (audio only) with its questions
 * The result is the average of the four parts; 60 % passes, as in the Goethe exams.
 * Wrong grammar answers go into the spaced-repetition review.
 */
import { LEVELS, LEVEL_TEST } from '../config.js';
import { getSessionsByLevel } from '../../data/index.js';
import { registerActions } from '../core/actions.js';
import { navigate } from '../core/router.js';
import { generateVocabularyQuiz, shuffleOptions } from '../components/steps/quiz.js';
import { markChoiceGroup, renderReadingQuestions, renderReadingText } from '../components/steps/reading.js';
import { umlautKeyboard } from '../components/shared.js';
import {
  addGrammarReview, isSessionCompleted, recordTestResult, testResult,
} from '../services/progress.js';
import { speak, stopSpeaking } from '../services/speech.js';
import { $, $$, escapeHtml, list, showToast } from '../utils/dom.js';
import { isAcceptedAnswer, splitSentences } from '../utils/german.js';
import { pickRandom } from '../utils/random.js';

let test = null;

function buildTest(levelId) {
  const sessions = getSessionsByLevel(levelId);
  const vocabulary = generateVocabularyQuiz(sessions.flatMap((session) => session.vocabulary))
    .slice(0, LEVEL_TEST.vocabularyQuestions)
    .map(shuffleOptions);
  const grammar = sessions.map((session) => {
    const index = Math.floor(Math.random() * session.grammar.exercises.length);
    return { sessionId: session.id, index, exercise: session.grammar.exercises[index] };
  });
  const withShuffledOptions = (block) => ({ ...block, questions: block.questions.map(shuffleOptions) });
  const reading = pickRandom(sessions, LEVEL_TEST.readingTexts).map((session) => withShuffledOptions(session.reading));
  const [listening] = pickRandom(sessions, LEVEL_TEST.listeningTexts)
    .map((session) => withShuffledOptions(session.listening));
  return { levelId, vocabulary, grammar, reading, listening, submitted: false };
}

/* ---------- rendering ---------- */

function renderHeader(levelId) {
  const level = LEVELS[levelId];
  const sessions = getSessionsByLevel(levelId);
  const done = sessions.filter((session) => isSessionCompleted(session.id)).length;
  const result = testResult(levelId);
  return `
    <div class="breadcrumb"><a href="#">Liniennetz</a> › <a href="#${levelId}">Linie ${level.name}</a> › Modultest</div>
    <h1>Modultest ${level.name}</h1>
    <p class="lead">A mock exam across all ${sessions.length} stations: vocabulary, grammar, reading and listening.
      You pass with ${LEVEL_TEST.passMark} %, as in the Goethe exam. Every attempt draws new tasks.</p>
    <p class="hint">${done} / ${sessions.length} Stationen gemeistert
      ${result ? ` · Bestes Ergebnis: <b>${result.best} %</b>${result.passed ? ' · bestanden ✓' : ''}` : ''}</p>`;
}

function renderPart(number, title, body) {
  return `
    <section class="panel test-part">
      <h2>Teil ${number} · ${title}</h2>
      ${body}
      <div class="counter" id="test-part-${number}"></div>
    </section>`;
}

function renderGrammarPart() {
  return `
    ${umlautKeyboard()}
    ${list(test.grammar, ({ exercise }, index) => {
      const input = `<input type="text" data-test-gap="${index}" autocomplete="off" autocapitalize="off"
                            spellcheck="false" aria-label="Lücke ${index + 1}">`;
      return `
        <div class="exercise">
          <div class="exercise-sentence">${index + 1}. ${escapeHtml(exercise.sentence).replace('___', input)}</div>
          ${exercise.hint ? `<div class="hint">Tipp: ${escapeHtml(exercise.hint)}</div>` : ''}
          <div class="feedback" id="test-gap-feedback-${index}"></div>
        </div>`;
    })}`;
}

function renderListeningPart() {
  return `
    <p class="muted">You may listen twice. There is no transcript, as in the exam.</p>
    <div class="row">
      <button class="button button-gold" data-action="test-listen">▶ Text hören</button>
      <button class="button button-outline button-small" data-action="test-listen-stop">■ Stopp</button>
      <span class="counter" id="test-listen-count">0 / 2</span>
    </div>
    ${renderReadingQuestions(test.listening.questions, 'test-listening')}`;
}

export function renderLevelTest(levelId) {
  if (!test || test.levelId !== levelId || test.submitted) test = buildTest(levelId);
  test.plays = 0;
  const level = LEVELS[levelId];

  return `
    <section class="band">
      <div class="container" style="--line-color:${level.color}">
        <div class="level-header">${renderHeader(levelId)}</div>
        ${renderPart(1, 'Wortschatz', renderReadingQuestions(test.vocabulary, 'test-vocabulary'))}
        ${renderPart(2, 'Grammatik', renderGrammarPart())}
        ${renderPart(3, 'Lesen', list(test.reading, (reading, index) => `
          <div class="two-columns test-reading">
            <div>${renderReadingText(reading)}</div>
            <div>${renderReadingQuestions(reading.questions, `test-reading-${index}`)}</div>
          </div>`))}
        ${renderPart(4, 'Hören', renderListeningPart())}
        <div class="panel test-result" id="test-result">
          <button class="button button-ink" data-action="test-submit">Test abgeben</button>
        </div>
      </div>
    </section>`;
}

/* ---------- scoring ---------- */

function scoreGrammar() {
  let correct = 0;
  for (const input of $$('[data-test-gap]')) {
    const index = Number(input.dataset.testGap);
    const { sessionId, index: exerciseIndex, exercise } = test.grammar[index];
    const isCorrect = isAcceptedAnswer(input.value, exercise.answers);
    input.classList.toggle('is-correct', isCorrect);
    input.classList.toggle('is-wrong', !isCorrect);
    input.disabled = true;
    $(`#test-gap-feedback-${index}`).innerHTML = isCorrect
      ? '<span class="text-correct">Richtig ✓</span>'
      : `<span class="text-wrong">Richtig ist: ${escapeHtml(exercise.answers[0])}</span>`;
    if (isCorrect) correct += 1;
    else addGrammarReview(sessionId, exerciseIndex);
  }
  return correct / test.grammar.length;
}

function submitTest() {
  const vocabulary = markChoiceGroup(test.vocabulary, 'test-vocabulary') / test.vocabulary.length;
  const grammar = scoreGrammar();
  const readingQuestions = test.reading.flatMap((reading) => reading.questions);
  const readingCorrect = test.reading.reduce(
    (sum, reading, index) => sum + markChoiceGroup(reading.questions, `test-reading-${index}`), 0,
  );
  const reading = readingCorrect / readingQuestions.length;
  const listening = markChoiceGroup(test.listening.questions, 'test-listening') / test.listening.questions.length;

  const parts = [vocabulary, grammar, reading, listening];
  parts.forEach((share, index) => {
    $(`#test-part-${index + 1}`).textContent = `${Math.round(share * 100)} %`;
  });
  const percent = (parts.reduce((sum, share) => sum + share, 0) / parts.length) * 100;
  const { passed, best, firstPass } = recordTestResult(test.levelId, percent, LEVEL_TEST.passMark);
  test.submitted = true;
  stopSpeaking();

  const level = LEVELS[test.levelId];
  const weakest = ['Wortschatz', 'Grammatik', 'Lesen', 'Hören'][parts.indexOf(Math.min(...parts))];
  $('#test-result').innerHTML = `
    <h2>${Math.round(percent)} % – ${passed ? 'bestanden ✓' : 'noch nicht bestanden'}</h2>
    <p>${passed
      ? `Glückwunsch! Du hast die Linie ${level.name} abgeschlossen.`
      : `Du brauchst ${LEVEL_TEST.passMark} %. Übe vor allem <b>${weakest}</b> und versuch es noch einmal.`}
      Bestes Ergebnis: ${best} %. Falsche Grammatikaufgaben sind jetzt in deiner Wiederholung.</p>
    <div class="row">
      <button class="button button-ink" data-action="test-new" data-level="${test.levelId}">Neuer Test</button>
      <a class="button button-outline" href="#fortschritt">Zum Fortschritt</a>
    </div>`;
  if (firstPass) showToast(`Modultest ${level.name} bestanden ✓`);
  $('#test-result').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

registerActions({
  'test-listen'() {
    if (test.plays >= 2) {
      showToast('Du hast den Text schon zweimal gehört.');
      return;
    }
    test.plays += 1;
    $('#test-listen-count').textContent = `${test.plays} / 2`;
    stopSpeaking();
    for (const sentence of splitSentences(test.listening.text)) speak(sentence, { queue: true });
  },
  'test-listen-stop': stopSpeaking,
  'test-submit'() {
    if (test.submitted) return;
    submitTest();
  },
  'test-new'(button) {
    test = null;
    navigate(`${button.dataset.level}-test`);
  },
});

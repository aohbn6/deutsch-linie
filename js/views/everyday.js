/**
 * Alltagsdeutsch (#alltag): everyday spoken German by situation.
 *   - phrases with audio, standard meaning, English and register; „Merken“ saves a
 *     phrase to the learner's own words (review + Anki export)
 *   - a dialogue per situation, switchable between spoken and textbook German
 *   - a short quiz per situation, and how spoken grammar differs from exam German
 */
import { REGISTERS, SITUATIONS, SPOKEN_GRAMMAR } from '../../data/everyday.js';
import { registerActions } from '../core/actions.js';
import { renderPracticeTabs } from '../components/practice-tabs.js';
import { speakButton } from '../components/shared.js';
import { shuffleOptions } from '../components/steps/quiz.js';
import { markChoiceGroup, renderReadingQuestions } from '../components/steps/reading.js';
import { addCustomWord, getCustomWords } from '../services/progress.js';
import { speak, stopSpeaking } from '../services/speech.js';
import { $, escapeHtml, list, showToast } from '../utils/dom.js';
import { pickRandom } from '../utils/random.js';

const QUIZ_LENGTH = 6;
const GRAMMAR_TAB = 'grammatik';
const view = { situation: SITUATIONS[0].id, mode: 'spoken', quiz: null };

const currentSituation = () => SITUATIONS.find((situation) => situation.id === view.situation);
const isSaved = (phrase) => getCustomWords().some((word) => word.word === phrase.spoken);

/** Six „Was bedeutet …?“ questions with distractors from the same situation. */
export function buildQuiz(situation, length = QUIZ_LENGTH) {
  return pickRandom(situation.phrases, Math.min(length, situation.phrases.length)).map((phrase) => {
    const others = pickRandom(situation.phrases.filter((other) => other.meaning !== phrase.meaning), 2);
    return shuffleOptions({
      prompt: `Was bedeutet „${phrase.spoken}“?`,
      options: [phrase.meaning, ...others.map((other) => other.meaning)],
      answer: 0,
    });
  });
}

function renderRegister(register) {
  const info = REGISTERS[register];
  return `<span class="register register-${register}" title="${escapeHtml(info.hint)}">${info.label}</span>`;
}

function renderPhrases(situation) {
  return `
    <div class="phrase-list">
      ${list(situation.phrases, (phrase, index) => `
        <div class="phrase">
          ${speakButton(phrase.spoken)}
          <div class="phrase-text">
            <b>${escapeHtml(phrase.spoken)}</b> ${renderRegister(phrase.register)}
            <div>= ${escapeHtml(phrase.meaning)} <span class="hint">· ${escapeHtml(phrase.english)}</span></div>
            ${phrase.note ? `<div class="hint">${escapeHtml(phrase.note)}</div>` : ''}
          </div>
          <button class="button button-outline button-small" data-action="everyday-save" data-index="${index}"
                  ${isSaved(phrase) ? 'disabled' : ''}>${isSaved(phrase) ? '✓ gemerkt' : '+ Merken'}</button>
        </div>`)}
    </div>`;
}

function renderDialogue(situation) {
  const spoken = view.mode === 'spoken';
  return `
    <div class="row row-between">
      <h3 class="no-margin">Dialog</h3>
      <div class="row">
        <div class="segmented" role="group" aria-label="Version">
          <button class="${spoken ? 'is-active' : ''}" data-action="everyday-mode" data-mode="spoken">Gesprochen</button>
          <button class="${spoken ? '' : 'is-active'}" data-action="everyday-mode" data-mode="standard">Lehrbuch</button>
        </div>
        <button class="button button-gold button-small" data-action="everyday-play">▶ Alles hören</button>
      </div>
    </div>
    <div class="dialogue">
      ${list(situation.dialogue, (line) => {
        const text = spoken ? line.spoken : line.standard;
        const side = line.speaker === situation.dialogue[0].speaker ? 'a' : 'b';
        return `
          <div class="bubble bubble-${side}">
            ${speakButton(text)}
            <div>
              <div class="bubble-speaker">${escapeHtml(line.speaker)}</div>
              <div>${escapeHtml(text)}</div>
              <div class="bubble-english">${escapeHtml(spoken ? line.standard : line.spoken)} · ${escapeHtml(line.english)}</div>
            </div>
          </div>`;
      })}
    </div>`;
}

function renderQuiz() {
  if (!view.quiz) {
    return `<button class="button button-ink" data-action="everyday-quiz">Quiz starten (${QUIZ_LENGTH} Fragen)</button>`;
  }
  return `
    ${renderReadingQuestions(view.quiz, 'everyday-quiz')}
    <div class="row">
      <button class="button button-ink" data-action="everyday-quiz-check">Prüfen</button>
      <span class="counter" id="everyday-quiz-score"></span>
    </div>`;
}

function renderSituation() {
  const situation = currentSituation();
  return `
    <p class="muted">${escapeHtml(situation.intro)}</p>
    ${renderPhrases(situation)}
    <div class="panel-section">${renderDialogue(situation)}</div>
    <div class="panel-section">
      <h3>Quiz: Was bedeutet das?</h3>
      <div id="everyday-quiz-area">${renderQuiz()}</div>
    </div>`;
}

function renderSpokenGrammar() {
  return `
    <p class="muted">Spoken German bends the rules you learn for the exam. Understand these forms when you
      hear them – but in the Goethe writing part and in applications, always use the „Schrift“ version.</p>
    <div class="spoken-grammar">
      ${list(SPOKEN_GRAMMAR, (item) => `
        <article class="spoken-card">
          <h3>${escapeHtml(item.title)}</h3>
          <p class="hint">${escapeHtml(item.explanation)}</p>
          <div class="spoken-pair">
            <div><span class="register register-locker">gesprochen</span> ${speakButton(item.spoken)}
              <p>${escapeHtml(item.spoken)}</p></div>
            <div><span class="register register-neutral">Schrift</span>
              <p>${escapeHtml(item.written)}</p></div>
          </div>
        </article>`)}
    </div>`;
}

export function renderEveryday() {
  const chips = [...SITUATIONS.map((situation) => [situation.id, situation.title]), [GRAMMAR_TAB, 'Gesprochene Grammatik']];
  return `
    <section class="band">
      <div class="container">
        ${renderPracticeTabs('alltag')}
        <div class="section-header">
          <div><h2>Alltagsdeutsch</h2>
            <span class="muted">How people really talk – ${SITUATIONS.reduce((sum, s) => sum + s.phrases.length, 0)} phrases in
              ${SITUATIONS.length} situations, including Bavarian for Munich</span></div>
        </div>
        <div class="chips" role="tablist">
          ${list(chips, ([id, title]) => `
            <button class="chip ${view.situation === id ? 'is-active' : ''}" role="tab" data-action="everyday-situation"
                    data-id="${id}" aria-selected="${view.situation === id}">${escapeHtml(title)}</button>`)}
        </div>
        <div class="panel" id="everyday-panel">
          ${view.situation === GRAMMAR_TAB ? renderSpokenGrammar() : renderSituation()}
        </div>
        <p class="register-legend">${list(Object.entries(REGISTERS), ([id, info]) =>
          `<span>${renderRegister(id)} ${escapeHtml(info.hint)}</span>`)}</p>
      </div>
    </section>`;
}

function refreshPanel() {
  $('#everyday-panel').innerHTML = view.situation === GRAMMAR_TAB ? renderSpokenGrammar() : renderSituation();
}

registerActions({
  'everyday-situation'(button) {
    stopSpeaking();
    view.situation = button.dataset.id;
    view.quiz = null;
    for (const chip of document.querySelectorAll('[data-action="everyday-situation"]')) {
      const active = chip === button;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-selected', String(active));
    }
    refreshPanel();
  },
  'everyday-mode'(button) {
    view.mode = button.dataset.mode;
    refreshPanel();
  },
  'everyday-play'() {
    stopSpeaking();
    for (const line of currentSituation().dialogue) {
      speak(view.mode === 'spoken' ? line.spoken : line.standard, { queue: true });
    }
  },
  'everyday-save'(button) {
    const phrase = currentSituation().phrases[Number(button.dataset.index)];
    addCustomWord({ word: phrase.spoken, forms: phrase.meaning, english: phrase.english, example: '' });
    button.disabled = true;
    button.textContent = '✓ gemerkt';
    showToast('Gemerkt ✓ – jetzt in deiner Wiederholung und unter „Meine Wörter“.');
  },
  'everyday-quiz'() {
    view.quiz = buildQuiz(currentSituation());
    $('#everyday-quiz-area').innerHTML = renderQuiz();
  },
  'everyday-quiz-check'() {
    const correct = markChoiceGroup(view.quiz, 'everyday-quiz');
    $('#everyday-quiz-score').innerHTML = `${correct} / ${view.quiz.length} richtig ·
      <button class="button button-outline button-small" data-action="everyday-quiz">Neues Quiz</button>`;
  },
});

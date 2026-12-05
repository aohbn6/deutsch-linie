/**
 * Satzbau (#satzbau): word-order trainer for speaking.
 * Ten patterns (verb in position 2, questions, verb brackets, separable verbs, weil/dass,
 * clause first, „nicht“, the middle field, connectors), eight sentences each.
 *
 * A sentence is answered by saying it (speech recognition), by tapping word tiles or by typing.
 * Two modes: from English, or by ear (listen to the German sentence and rebuild it).
 * Feedback colours the verbs and marks the words that are out of place.
 * The best score per pattern is stored with the Modultest results (key „satzbau-<id>“).
 */
import { PATTERNS, getPattern } from '../../data/word-order.js';
import { registerActions, registerInputActions } from '../core/actions.js';
import { renderPracticeTabs } from '../components/practice-tabs.js';
import { speakButton } from '../components/shared.js';
import { recordTestResult, testResult } from '../services/progress.js';
import { speak, stopSpeaking } from '../services/speech.js';
import { isRecognitionSupported, listen, recognitionErrorMessage } from '../services/voice-input.js';
import { $, escapeHtml, list, showToast } from '../utils/dom.js';
import { shuffle } from '../utils/random.js';
import { compareWordOrder, parseMarked, plainSentence, tilesOf, wordsOf } from '../utils/word-order.js';

const PASS_MARK = 80;
const resultKey = (patternId) => `satzbau-${patternId}`;

const view = {
  patternId: null,
  mode: 'en', // 'en' = from English, 'hear' = by ear
  order: [],
  position: 0,
  tiles: [], // [{ id, text }]
  built: [], // tile ids in answer order
  typing: false,
  feedback: null, // result of the last check, or null
  results: [], // [{ sentence, correct }]
  listening: null,
};

/* ---------- helpers ---------- */

/** A marked sentence as HTML: conjugated verb gold, end-of-sentence verb parts underlined. */
export function renderMarked(sentence) {
  const html = parseMarked(sentence).map(({ text, role }) => (role
    ? `<span class="wo-${role}">${escapeHtml(text)}</span>`
    : escapeHtml(text))).join('');
  return `<span class="wo-sentence">${html}</span>`;
}

const currentPattern = () => getPattern(view.patternId);
const currentSentence = () => currentPattern().sentences[view.order[view.position]];

function startCard() {
  stopListening();
  const sentence = currentSentence();
  view.tiles = shuffle(tilesOf(sentence.de).map((text, id) => ({ id, text })));
  view.built = [];
  view.typing = false;
  view.feedback = null;
}

function startPattern(patternId) {
  stopSpeaking();
  view.patternId = patternId;
  view.order = shuffle(currentPattern().sentences.map((_, index) => index));
  view.position = 0;
  view.results = [];
  startCard();
}

function stopListening() {
  view.listening?.stop();
  view.listening = null;
}

/* ---------- rendering: overview ---------- */

function renderOverview() {
  return `
    <p class="muted">The verb decides where everything goes. Each pattern has eight everyday sentences:
      say them out loud (or tap or type them) until the word order feels automatic.
      ${PASS_MARK} % masters a pattern.</p>
    <p class="wo-legend"><span class="wo-verb">gehe</span> conjugated verb (position 2)
      <span class="wo-end">gegangen</span> verb part at the end</p>
    <div class="wo-patterns">
      ${list(PATTERNS, (pattern, index) => {
        const result = testResult(resultKey(pattern.id));
        return `
          <button class="wo-pattern ${result?.passed ? 'is-done' : ''}" data-action="satzbau-open" data-id="${pattern.id}">
            <span class="wo-number">${index + 1}</span>
            <span>
              <b>${escapeHtml(pattern.title)}</b>
              <span class="wo-example">${renderMarked(pattern.examples[0])}</span>
              <span class="hint">${result ? `Bestes Ergebnis ${result.best} %${result.passed ? ' ✓' : ''}` : 'Noch nicht geübt'}</span>
            </span>
          </button>`;
      })}
    </div>`;
}

/* ---------- rendering: one pattern ---------- */

function renderRule(pattern) {
  return `
    <div class="wo-rule">
      <p>${escapeHtml(pattern.rule)}</p>
      <div class="wo-slots">${list(pattern.slots.filter(Boolean), (slot) => `<span>${escapeHtml(slot)}</span>`)}</div>
      ${list(pattern.examples, (example) => `
        <div class="wo-example-line">${speakButton(plainSentence(example))} ${renderMarked(example)}</div>`)}
    </div>`;
}

function renderHints(sentence) {
  const hints = [];
  if (sentence.start) hints.push(`Beginne mit „${escapeHtml(sentence.start)}“`);
  if (sentence.use) hints.push(`Benutze „${escapeHtml(sentence.use)}“`);
  return hints.length ? `<p class="hint">${hints.join(' · ')}</p>` : '';
}

function renderPrompt(sentence) {
  if (view.mode === 'hear' && !view.feedback) {
    return `
      <div class="wo-prompt">
        <button class="button button-gold" data-action="satzbau-play">▶ Satz hören</button>
        <span class="muted">Listen, then say or build the sentence.</span>
      </div>`;
  }
  return `<div class="wo-prompt"><span class="wo-english">${escapeHtml(sentence.en)}</span></div>`;
}

function renderBuilder() {
  const byId = new Map(view.tiles.map((tile) => [tile.id, tile]));
  const free = view.tiles.filter((tile) => !view.built.includes(tile.id));
  return `
    <div class="wo-answer" aria-label="Deine Antwort">
      ${view.built.length
        ? list(view.built, (id, position) => `
            <button class="wo-tile is-placed" data-action="satzbau-remove" data-position="${position}">${escapeHtml(byId.get(id).text)}</button>`)
        : '<span class="hint">Tap the words in the right order – or press 🎤 and say the sentence.</span>'}
    </div>
    <div class="wo-bank">
      ${list(free, (tile) => `<button class="wo-tile" data-action="satzbau-add" data-tile="${tile.id}">${escapeHtml(tile.text)}</button>`)}
    </div>
    ${view.typing ? `
      <input type="text" id="satzbau-typed" data-input-action="satzbau-typed-key" autocomplete="off" autocapitalize="off"
             spellcheck="false" placeholder="Satz eintippen und Enter drücken" aria-label="Satz eintippen">` : ''}
    <div class="row">
      ${isRecognitionSupported() ? '<button class="button button-gold" data-action="satzbau-speak">🎤 Sagen</button>' : ''}
      <button class="button button-ink" data-action="satzbau-check" ${view.built.length || view.typing ? '' : 'disabled'}>Prüfen</button>
      <button class="button button-outline button-small" data-action="satzbau-reset">Zurücksetzen</button>
      <button class="button button-outline button-small" data-action="satzbau-type">⌨ Tippen</button>
      <span class="counter" id="satzbau-heard"></span>
    </div>`;
}

/** The missing words in their original spelling (the check compares normalised words). */
function missingWords(sentence, missing) {
  const left = new Map();
  for (const word of missing) left.set(word, (left.get(word) ?? 0) + 1);
  return tilesOf(sentence.de).filter((tile) => {
    const key = wordsOf(tile)[0];
    if (!left.get(key)) return false;
    left.set(key, left.get(key) - 1);
    return true;
  });
}

/** The learner's words in their own spelling, if they line up with the checked words. */
function answerWords(answer, marks) {
  const words = String(answer).replace(/[,.!?;:„“"]/g, ' ').split(/\s+/).filter(Boolean);
  return words.length === marks.length ? words : marks.map((mark) => mark.word);
}

function renderFeedback(sentence) {
  const { result, answer, source } = view.feedback;
  const missing = missingWords(sentence, result.missing).join(', ');
  const shown = answerWords(answer, result.marks);
  let message;
  if (result.correct) message = '<p class="text-correct"><b>Richtig ✓</b></p>';
  else if (source === 'speech' && !result.verbsHeard && result.orderOk) {
    message = `<p class="text-wrong"><b>Fast!</b> Ich habe nicht alle Verben gehört – es fehlt: ${escapeHtml(missing)}.</p>`;
  } else if (!result.orderOk) {
    message = '<p class="text-wrong"><b>Die Reihenfolge stimmt noch nicht.</b> Achte auf die markierten Verben.</p>';
  } else {
    message = `<p class="text-wrong"><b>Nicht ganz.</b> ${missing ? `Es fehlt: ${escapeHtml(missing)}.` : ''}</p>`;
  }
  return `
    <div class="wo-feedback ${result.correct ? 'is-correct' : 'is-wrong'}">
      ${message}
      ${result.correct ? '' : `<p class="wo-yours">Du: ${result.marks.map((mark, index) =>
        `<span class="${mark.ok ? '' : 'wo-off'}">${escapeHtml(shown[index])}</span>`).join(' ')}</p>`}
      <p class="wo-solution">${speakButton(plainSentence(sentence.de))} ${renderMarked(sentence.de)}</p>
      ${view.mode === 'hear' ? `<p class="hint">${escapeHtml(sentence.en)}</p>` : ''}
      ${answer && source === 'speech' ? `<p class="hint">Gehört: „${escapeHtml(answer)}“</p>` : ''}
      <button class="button button-ink" data-action="satzbau-next">
        ${view.position + 1 < view.order.length ? 'Weiter ›' : 'Ergebnis ›'}</button>
    </div>`;
}

function renderSummary(pattern) {
  const correct = view.results.filter((item) => item.correct).length;
  const percent = Math.round((correct / view.results.length) * 100);
  const wrong = view.results.filter((item) => !item.correct);
  const index = PATTERNS.indexOf(pattern);
  const next = PATTERNS[index + 1];
  return `
    <div class="wo-summary">
      <h3>${correct} / ${view.results.length} richtig · ${percent} %</h3>
      <p>${percent >= PASS_MARK ? 'Muster gemeistert ✓' : `Noch einmal üben – ${PASS_MARK} % braucht es zum Meistern.`}</p>
      ${wrong.length ? `<p class="hint">Diese Sätze noch einmal laut sagen:</p>
        ${list(wrong, (item) => `<p class="wo-example-line">${speakButton(plainSentence(item.sentence.de))} ${renderMarked(item.sentence.de)}</p>`)}` : ''}
      <div class="row">
        <button class="button button-gold" data-action="satzbau-open" data-id="${pattern.id}">Nochmal</button>
        ${next ? `<button class="button button-ink" data-action="satzbau-open" data-id="${next.id}">Nächstes Muster: ${escapeHtml(next.title)} ›</button>` : ''}
      </div>
    </div>`;
}

function renderDrill() {
  const pattern = currentPattern();
  if (view.position >= view.order.length) return renderSummary(pattern);
  const sentence = currentSentence();
  return `
    <div class="wo-card">
      <div class="row row-between">
        <span class="counter">Satz ${view.position + 1} / ${view.order.length}</span>
        <div class="segmented" role="group" aria-label="Modus">
          <button class="${view.mode === 'en' ? 'is-active' : ''}" data-action="satzbau-mode" data-mode="en">Aus dem Englischen</button>
          <button class="${view.mode === 'hear' ? 'is-active' : ''}" data-action="satzbau-mode" data-mode="hear">Nach Gehör</button>
        </div>
      </div>
      ${renderPrompt(sentence)}
      ${renderHints(sentence)}
      ${view.feedback ? renderFeedback(sentence) : renderBuilder()}
    </div>`;
}

function renderPatternPage() {
  const pattern = currentPattern();
  return `
    <p><button class="button button-outline button-small" data-action="satzbau-overview">‹ Alle Muster</button></p>
    <h3 class="no-margin-top">${PATTERNS.indexOf(pattern) + 1}. ${escapeHtml(pattern.title)}</h3>
    ${renderRule(pattern)}
    <div id="satzbau-drill">${renderDrill()}</div>`;
}

export function renderWordOrderTrainer() {
  return `
    <section class="band">
      <div class="container">
        ${renderPracticeTabs('satzbau')}
        <div class="section-header">
          <div><h2>Satzbau</h2>
            <span class="muted">Word order for speaking – ${PATTERNS.length} patterns, ${PATTERNS.reduce((n, p) => n + p.sentences.length, 0)} everyday sentences</span></div>
        </div>
        <div class="panel" id="satzbau-panel">${view.patternId ? renderPatternPage() : renderOverview()}</div>
      </div>
    </section>`;
}

function refresh() {
  const panel = $('#satzbau-panel');
  if (panel) panel.innerHTML = view.patternId ? renderPatternPage() : renderOverview();
}

function refreshDrill() {
  const drill = $('#satzbau-drill');
  if (drill) drill.innerHTML = renderDrill();
  if (view.typing && !view.feedback) $('#satzbau-typed')?.focus();
}

/* ---------- checking ---------- */

function check(answer, source) {
  if (view.feedback) return;
  const sentence = currentSentence();
  const result = compareWordOrder(sentence.de, answer, { tolerant: source === 'speech' });
  view.feedback = { result, answer, source };
  view.results.push({ sentence, correct: result.correct });
  if (view.results.length === view.order.length) {
    const percent = (view.results.filter((item) => item.correct).length / view.results.length) * 100;
    const { firstPass } = recordTestResult(resultKey(view.patternId), percent, PASS_MARK);
    if (firstPass) showToast(`Muster „${currentPattern().title}“ gemeistert ✓`);
  }
  refreshDrill();
  if (result.correct) speak(plainSentence(sentence.de));
}

function builtAnswer() {
  const byId = new Map(view.tiles.map((tile) => [tile.id, tile]));
  return view.built.map((id) => byId.get(id).text).join(' ');
}

registerActions({
  'satzbau-open'(button) {
    startPattern(button.dataset.id);
    refresh();
    $('#satzbau-panel')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  },
  'satzbau-overview'() {
    stopListening();
    view.patternId = null;
    refresh();
  },
  'satzbau-mode'(button) {
    view.mode = button.dataset.mode;
    refreshDrill();
  },
  'satzbau-play'() {
    stopSpeaking();
    speak(plainSentence(currentSentence().de));
  },
  'satzbau-add'(button) {
    view.built.push(Number(button.dataset.tile));
    refreshDrill();
  },
  'satzbau-remove'(button) {
    view.built.splice(Number(button.dataset.position), 1);
    refreshDrill();
  },
  'satzbau-reset'() {
    view.built = [];
    refreshDrill();
  },
  'satzbau-type'() {
    view.typing = !view.typing;
    refreshDrill();
  },
  'satzbau-check'() {
    const typed = $('#satzbau-typed')?.value.trim();
    check(typed || builtAnswer(), typed ? 'typed' : 'tiles');
  },
  'satzbau-speak'() {
    stopSpeaking();
    stopListening();
    const heard = $('#satzbau-heard');
    heard.textContent = 'Ich höre zu …';
    let text = '';
    view.listening = listen({
      onText: (value) => {
        text = value;
        heard.textContent = `„${value}“`;
      },
      onError: (code) => { heard.textContent = recognitionErrorMessage(code); },
      onEnd: () => {
        view.listening = null;
        if (text) check(text, 'speech');
      },
    });
  },
  'satzbau-next'() {
    stopSpeaking();
    view.position += 1;
    if (view.position < view.order.length) startCard();
    refreshDrill();
  },
});

registerInputActions({
  // „change“ fires when the learner presses Enter (or leaves the field); „input“ is ignored.
  'satzbau-typed-key'(input, event) {
    if (event?.type === 'change' && input.value.trim()) check(input.value.trim(), 'typed');
  },
});

window.addEventListener('hashchange', stopListening);

/**
 * Step 3 – Hören: listening text (whole or sentence by sentence),
 * comprehension questions and a two-sentence dictation.
 */
import { registerActions } from '../../core/actions.js';
import { sessionContext, submitStepResult } from '../../core/session-context.js';
import { speak, stopSpeaking } from '../../services/speech.js';
import { $, $$, escapeHtml, list } from '../../utils/dom.js';
import { normalizeAnswer, pickDictationSentences, splitSentences } from '../../utils/german.js';
import { speakButton, umlautKeyboard } from '../shared.js';

function renderQuestion(question, index) {
  const options = list(
    question.options,
    (option, optionIndex) =>
      `<button class="option" data-action="listening-select" data-question="${index}" data-option="${optionIndex}">${escapeHtml(option)}</button>`,
  );
  return `
    <div class="question-card">
      <p>${index + 1}. ${escapeHtml(question.prompt)}</p>
      <div class="options">${options}</div>
    </div>`;
}

function renderDictation(sentence, index) {
  return `
    <div class="exercise">
      <div class="row">
        ${speakButton(sentence)}
        <input type="text" class="grow" id="dictation-${index}" autocomplete="off" spellcheck="false"
               aria-label="Diktat ${index + 1}">
      </div>
      <div class="feedback" id="dictation-feedback-${index}"></div>
    </div>`;
}

export function render(session) {
  const { listening } = session;
  const sentences = splitSentences(listening.text);
  const waveBars = Array.from({ length: 28 }, (_, i) => `<i style="animation-delay:${(i % 7) * 0.12}s"></i>`).join('');

  return `
    <h2>Hören · ${escapeHtml(listening.title)}</h2>
    <p class="muted">Listen first without reading. Then answer. Switch to <b>Langsam</b> at the top if it is too fast.</p>
    <div class="two-columns">
      <div>
        <div class="player" id="player">
          <div class="row">
            <button class="button button-gold" data-action="listening-play">▶ Ganzen Text hören</button>
            <button class="button button-ghost-light button-small" data-action="listening-stop">■ Stopp</button>
          </div>
          <div class="wave" aria-hidden="true">${waveBars}</div>
          <div class="counter" id="player-status">${sentences.length} Sätze</div>
        </div>
        <h3>Satz für Satz</h3>
        <div class="sentences">
          ${list(sentences, (sentence) => `
            <div class="sentence">${speakButton(sentence)}<span class="is-blurred">${escapeHtml(sentence)}</span></div>`)}
        </div>
        <button class="button button-outline button-small" data-action="listening-toggle-transcript">
          Transkript zeigen / verbergen
        </button>
      </div>
      <div>
        <h3 class="no-margin-top">Fragen</h3>
        ${list(listening.questions, renderQuestion)}
        <div class="row">
          <button class="button button-ink" data-action="listening-check">Antworten prüfen</button>
          <span class="counter" id="listening-score"></span>
        </div>
        <h3>Diktat</h3>
        <p class="muted no-margin-top">Hear the sentence and write it exactly.</p>
        ${umlautKeyboard()}
        ${list(pickDictationSentences(listening.text), renderDictation)}
        <button class="button button-outline" data-action="dictation-check">Diktat prüfen</button>
      </div>
    </div>`;
}

function playWholeText() {
  const sentences = splitSentences(sessionContext.session.listening.text);
  const player = $('#player');
  stopSpeaking();
  player.classList.add('is-playing');
  sentences.forEach((sentence, index) => {
    speak(sentence, {
      queue: true,
      onStart: () => {
        $('#player-status').textContent = `Satz ${index + 1} / ${sentences.length}`;
      },
      onEnd: index === sentences.length - 1 ? () => player.classList.remove('is-playing') : undefined,
    });
  });
}

function checkQuestions() {
  const { questions } = sessionContext.session.listening;
  let correct = 0;

  questions.forEach((question, index) => {
    const buttons = $$(`[data-action="listening-select"][data-question="${index}"]`);
    const selected = buttons.find((button) => button.classList.contains('is-selected'));
    for (const button of buttons) {
      const optionIndex = Number(button.dataset.option);
      if (optionIndex === question.answer) button.classList.add('is-right');
      else if (button === selected) button.classList.add('is-wrong');
    }
    if (selected && Number(selected.dataset.option) === question.answer) correct += 1;
  });

  $('#listening-score').textContent = `${correct} / ${questions.length} richtig`;
  submitStepResult('listening', (correct / questions.length) * 100, 'Hören');
}

function checkDictation() {
  pickDictationSentences(sessionContext.session.listening.text).forEach((sentence, index) => {
    const typed = $(`#dictation-${index}`).value;
    const expectedWords = normalizeAnswer(sentence).split(' ');
    const typedWords = normalizeAnswer(typed).split(' ');
    const marked = sentence
      .split(' ')
      .map((word, i) => `<span class="${expectedWords[i] === typedWords[i] ? 'text-correct' : 'text-wrong'}">${escapeHtml(word)}</span>`)
      .join(' ');
    const perfect = normalizeAnswer(sentence) === normalizeAnswer(typed);
    $(`#dictation-feedback-${index}`).innerHTML = (perfect ? '<b class="text-correct">Perfekt! </b>' : '') + marked;
  });
}

registerActions({
  'listening-play': playWholeText,
  'listening-stop'() {
    stopSpeaking();
    $('#player').classList.remove('is-playing');
  },
  'listening-toggle-transcript'() {
    for (const span of $$('.sentence span')) span.classList.toggle('is-blurred');
  },
  'listening-select'(button) {
    const siblings = $$(`[data-action="listening-select"][data-question="${button.dataset.question}"]`);
    for (const sibling of siblings) sibling.classList.remove('is-selected', 'is-right', 'is-wrong');
    button.classList.add('is-selected');
  },
  'listening-check': checkQuestions,
  'dictation-check': checkDictation,
});

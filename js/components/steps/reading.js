/**
 * Step 3 – Lesen: an exam-style text (Goethe A2/B1 reading part) with
 * comprehension questions: multiple choice or richtig/falsch.
 */
import { registerActions } from '../../core/actions.js';
import { sessionContext, submitStepResult } from '../../core/session-context.js';
import { $, $$, escapeHtml, list } from '../../utils/dom.js';
import { countWords } from '../../utils/german.js';
import { shuffleOptions } from './quiz.js';

/** Question cards shared with the Modultest. `group` keeps several texts on one page apart. */
export function renderReadingQuestions(questions, group = 'reading') {
  return list(questions, (question, index) => `
    <div class="question-card">
      <p>${index + 1}. ${escapeHtml(question.prompt)}</p>
      <div class="options">
        ${list(question.options, (option, optionIndex) => `
          <button class="option" data-action="choice-select" data-group="${group}" data-question="${index}"
                  data-option="${optionIndex}">${escapeHtml(option)}</button>`)}
      </div>
    </div>`);
}

/**
 * Marks the answers of one question group and returns the number of correct answers.
 * Works for every block rendered with renderReadingQuestions.
 */
export function markChoiceGroup(questions, group) {
  let correct = 0;
  questions.forEach((question, index) => {
    const buttons = $$(`[data-action="choice-select"][data-group="${group}"][data-question="${index}"]`);
    const selected = buttons.find((button) => button.classList.contains('is-selected'));
    for (const button of buttons) {
      const optionIndex = Number(button.dataset.option);
      if (optionIndex === question.answer) button.classList.add('is-right');
      else if (button === selected) button.classList.add('is-wrong');
    }
    if (selected && Number(selected.dataset.option) === question.answer) correct += 1;
  });
  return correct;
}

export function renderReadingText(reading) {
  const paragraphs = reading.text.split(/\n+/).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('');
  return `
    <article class="reading-text">
      <div class="reading-type">${escapeHtml(reading.textType)}</div>
      <h3>${escapeHtml(reading.title)}</h3>
      ${paragraphs}
    </article>`;
}

/** Questions with shuffled options, kept per session so checking matches what is shown. */
let shown = { sessionId: null, questions: [] };

function questionsFor(session) {
  if (shown.sessionId !== session.id) {
    shown = { sessionId: session.id, questions: session.reading.questions.map(shuffleOptions) };
  }
  return shown.questions;
}

export function render(session) {
  const { reading } = session;
  const questions = questionsFor(session);
  const minutes = Math.max(2, Math.round(countWords(reading.text) / 60));
  return `
    <h2>Lesen · ${escapeHtml(reading.title)}</h2>
    <p class="muted">${escapeHtml(reading.examPart)} · Zeit wie in der Prüfung: etwa ${minutes} Minuten.
      Read the questions first, then look for the answers in the text.</p>
    <div class="two-columns">
      <div>${renderReadingText(reading)}</div>
      <div>
        <h3 class="no-margin-top">Aufgaben</h3>
        ${renderReadingQuestions(questions)}
        <div class="row">
          <button class="button button-ink" data-action="reading-check">Antworten prüfen</button>
          <span class="counter" id="reading-score"></span>
        </div>
      </div>
    </div>`;
}

registerActions({
  'choice-select'(button) {
    const { group, question } = button.dataset;
    const siblings = $$(`[data-action="choice-select"][data-group="${group}"][data-question="${question}"]`);
    for (const sibling of siblings) sibling.classList.remove('is-selected', 'is-right', 'is-wrong');
    button.classList.add('is-selected');
  },
  'reading-check'() {
    const questions = questionsFor(sessionContext.session);
    const correct = markChoiceGroup(questions, 'reading');
    $('#reading-score').textContent = `${correct} / ${questions.length} richtig`;
    submitStepResult('reading', (correct / questions.length) * 100, 'Lesen');
  },
});

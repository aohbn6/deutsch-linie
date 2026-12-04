/**
 * Step 2 – Grammatik: explanation, table, examples and a gap-fill drill.
 * The explanation is trusted HTML from the course content.
 */
import { registerActions } from '../../core/actions.js';
import { reviewGrammarLater, sessionContext, submitStepResult } from '../../core/session-context.js';
import { $, $$, escapeHtml, list } from '../../utils/dom.js';
import { isAcceptedAnswer } from '../../utils/german.js';
import { speakButton, umlautKeyboard } from '../shared.js';

function renderTable({ headers, rows }) {
  return `
    <div class="table-wrap">
      <table>
        <thead><tr>${list(headers, (cell) => `<th>${escapeHtml(cell)}</th>`)}</tr></thead>
        <tbody>${list(rows, (row) => `<tr>${list(row, (cell) => `<td>${escapeHtml(cell)}</td>`)}</tr>`)}</tbody>
      </table>
    </div>`;
}

function renderExample(example) {
  return `
    <div class="example">
      ${speakButton(example.german)}
      <div>
        <div class="example-german">${escapeHtml(example.german)}</div>
        <div class="example-english">${escapeHtml(example.english)}</div>
      </div>
    </div>`;
}

function renderExercise(exercise, index) {
  const input = `<input type="text" data-exercise="${index}" autocomplete="off" autocapitalize="off"
                        spellcheck="false" aria-label="Lücke ${index + 1}">`;
  const sentence = escapeHtml(exercise.sentence).replace('___', input);
  return `
    <div class="exercise">
      <div class="exercise-sentence">${index + 1}. ${sentence}</div>
      ${exercise.hint ? `<div class="hint">Tipp: ${escapeHtml(exercise.hint)}</div>` : ''}
      <div class="feedback" id="exercise-feedback-${index}"></div>
    </div>`;
}

export function render(session) {
  const { grammar } = session;
  return `
    <h2>${escapeHtml(session.grammarTopic)}</h2>
    ${session.grammarFocus === 'receptive'
      ? `<p class="receptive-note"><b>${escapeHtml(session.cefr)}-Ausblick:</b> Für B1 reicht es,
           diese Struktur in Texten zu erkennen und zu verstehen. Die Übungen sind ein Zusatzangebot.</p>`
      : ''}
    <div class="explanation">${grammar.explanation}</div>
    ${renderTable(grammar.table)}
    <h3>Beispiele</h3>
    <div class="examples">${list(grammar.examples, renderExample)}</div>
    <h3>Übung — type the missing part</h3>
    ${umlautKeyboard()}
    <div class="exercises">${list(grammar.exercises, renderExercise)}</div>
    <div class="row">
      <button class="button button-ink" data-action="grammar-check">Prüfen</button>
      <button class="button button-outline" data-action="grammar-show-solutions">Lösungen zeigen</button>
      <span class="counter" id="grammar-score"></span>
    </div>`;
}

function checkExercises() {
  const { exercises } = sessionContext.session.grammar;
  let correct = 0;

  for (const input of $$('[data-exercise]')) {
    const exercise = exercises[Number(input.dataset.exercise)];
    const isCorrect = isAcceptedAnswer(input.value, exercise.answers);
    input.classList.toggle('is-correct', isCorrect);
    input.classList.toggle('is-wrong', !isCorrect);
    $(`#exercise-feedback-${input.dataset.exercise}`).innerHTML = isCorrect
      ? '<span class="text-correct">Richtig ✓</span>'
      : `<span class="text-wrong">Richtig ist: ${escapeHtml(exercise.answers[0])}</span>`;
    if (isCorrect) correct += 1;
    else if (input.value.trim()) reviewGrammarLater(Number(input.dataset.exercise));
  }

  $('#grammar-score').textContent = `${correct} / ${exercises.length} richtig`;
  submitStepResult('grammar', (correct / exercises.length) * 100, 'Grammatik');
}

registerActions({
  'grammar-check': checkExercises,
  'grammar-show-solutions'() {
    const { exercises } = sessionContext.session.grammar;
    for (const input of $$('[data-exercise]')) input.value = exercises[Number(input.dataset.exercise)].answers[0];
  },
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && event.target.matches('[data-exercise]')) {
    event.preventDefault();
    checkExercises();
  }
});

/**
 * Step 4 – Schreiben: writing task with live word count and checklist.
 * The draft is saved while typing.
 */
import { registerActions, registerInputActions } from '../../core/actions.js';
import { sessionContext, submitStepResult } from '../../core/session-context.js';
import { getDraft, saveDraft } from '../../services/progress.js';
import { $, escapeHtml, list, showToast } from '../../utils/dom.js';
import { countWords } from '../../utils/german.js';
import { insertAtCursor, umlautKeyboard } from '../shared.js';

export function render(session) {
  const { writing } = session;
  return `
    <h2>Schreiben</h2>
    <div class="task-box">
      <b>Aufgabe:</b> ${escapeHtml(writing.task)}
      <ul>${list(writing.points, (point) => `<li>${escapeHtml(point)}</li>`)}</ul>
      <div class="hint">Ziel: ${writing.wordRange.min}–${writing.wordRange.max} Wörter</div>
    </div>
    <div class="two-columns">
      <div>
        ${umlautKeyboard()}
        <textarea id="writing-text" data-input-action="writing-input" spellcheck="false"
                  placeholder="Schreib hier …">${escapeHtml(getDraft(session.id))}</textarea>
        <div class="row row-between">
          <span class="counter" id="word-count"></span>
          <button class="button button-ink" data-action="writing-submit">Fertig — speichern ✓</button>
        </div>
      </div>
      <div>
        <h3 class="no-margin-top">Checkliste</h3>
        <ul class="checklist">
          ${list(writing.checklist, (item, index) => `<li data-check="${index}">${escapeHtml(item.label)}</li>`)}
        </ul>
        <h3>Nützliche Redemittel</h3>
        <div class="row">
          ${list(writing.phrases, (phrase) => `
            <button class="button button-outline button-small" data-action="writing-insert-phrase"
                    data-phrase="${escapeHtml(phrase)}">${escapeHtml(phrase)}</button>`)}
        </div>
        <h3>Mustertext</h3>
        <button class="button button-outline button-small" data-action="writing-toggle-model">Mustertext zeigen</button>
        <div class="model-text" id="model-text" hidden>${escapeHtml(writing.modelText)}</div>
      </div>
    </div>`;
}

/** Share of checklist items the text meets, in percent. */
function checklistPercent(text) {
  const { checklist } = sessionContext.session.writing;
  const met = checklist.filter((item) => new RegExp(item.pattern, 'i').test(text)).length;
  return (met / checklist.length) * 100;
}

function updateFeedback() {
  const textarea = $('#writing-text');
  if (!textarea) return;
  const { writing, id } = sessionContext.session;
  const text = textarea.value;
  const words = countWords(text);
  const { min, max } = writing.wordRange;

  let lengthNote = ' · gute Länge ✓';
  if (words < min) lengthNote = ` · noch ${min - words}`;
  else if (words > max) lengthNote = ' · etwas zu lang';
  $('#word-count').textContent = `${words} Wörter${lengthNote}`;

  writing.checklist.forEach((item, index) => {
    const fulfilled = new RegExp(item.pattern, 'i').test(text);
    $(`[data-check="${index}"]`).classList.toggle('is-done', fulfilled);
  });

  saveDraft(id, text);
}

export const afterRender = updateFeedback;

registerInputActions({ 'writing-input': updateFeedback });

registerActions({
  'writing-insert-phrase'(button) {
    insertAtCursor($('#writing-text'), `${button.dataset.phrase} `);
  },
  'writing-toggle-model'() {
    const model = $('#model-text');
    model.hidden = !model.hidden;
  },
  'writing-submit'() {
    const text = $('#writing-text').value;
    const { min } = sessionContext.session.writing.wordRange;
    if (countWords(text) < min) {
      showToast(`Dein Text braucht mindestens ${min} Wörter.`);
      return;
    }
    updateFeedback();
    submitStepResult('writing', checklistPercent(text), 'Schreiben');
  },
});

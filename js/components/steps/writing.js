/**
 * Step 7 – Schreiben: writing task with live word count and checklist.
 * The draft is saved while typing.
 * Feedback: free proofreading (LanguageTool) inside the page, and a button that
 * copies the text with task and exam criteria for detailed feedback from Claude.
 */
import { registerActions, registerInputActions } from '../../core/actions.js';
import { sessionContext, submitStepResult } from '../../core/session-context.js';
import { addMistakes, getDraft, saveDraft } from '../../services/progress.js';
import { renderCorrectionImport } from '../correction-import.js';
import { $, escapeHtml, list, showToast } from '../../utils/dom.js';
import { countWords } from '../../utils/german.js';
import { insertAtCursor, umlautKeyboard } from '../shared.js';
import { checkGermanText } from '../../services/text-check.js';
import { buildCorrectionPrompt, CLAUDE_URL } from '../../services/claude-prompt.js';

export function render(session) {
  const { writing } = session;
  proofread.text = null; // a new panel starts without old marks
  proofread.issues = [];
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
        <div class="feedback-tools">
          <h3>Feedback</h3>
          <div class="row">
            <button class="button button-outline" data-action="writing-proofread">Fehler prüfen</button>
            <button class="button button-outline" data-action="writing-copy-claude">Für Claude kopieren</button>
          </div>
          <p class="hint">
            <b>Fehler prüfen</b> sends your text to <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>
            (free) and marks spelling and grammar mistakes. It does not catch everything.
            <b>Für Claude kopieren</b> copies your text with the task and exam criteria – paste it into
            <a href="${CLAUDE_URL}" target="_blank" rel="noopener">claude.ai</a> for a full correction.
          </p>
          <div id="proofread-result" aria-live="polite"></div>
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

/* ---------- proofreading (LanguageTool) ---------- */

const KIND_LABELS = { spelling: 'Rechtschreibung', grammar: 'Grammatik', style: 'Stil' };
/** The free service allows 20 checks a minute; one every few seconds is plenty. */
const PROOFREAD_PAUSE_MS = 4000;

/** Result of the last check; only valid while the text is unchanged. */
const proofread = { text: null, issues: [], busy: false };

function renderMarkedText(text, issues) {
  let html = '';
  let position = 0;
  issues.forEach((issue, index) => {
    if (issue.offset < position) return; // overlapping matches: keep the first
    html += escapeHtml(text.slice(position, issue.offset));
    html += `<mark class="lt-mark lt-${issue.kind}" title="${escapeHtml(issue.message)}">${escapeHtml(text.substr(issue.offset, issue.length))}<sup>${index + 1}</sup></mark>`;
    position = issue.offset + issue.length;
  });
  return html + escapeHtml(text.slice(position));
}

function renderProofread() {
  const area = $('#proofread-result');
  if (!area) return;
  const { text, issues } = proofread;
  if (text === null) {
    area.innerHTML = '';
    return;
  }
  if (issues.length === 0) {
    area.innerHTML = '<p class="text-correct">Keine Fehler gefunden ✓ (LanguageTool findet nicht alles – für eine vollständige Korrektur frag Claude.)</p>';
    return;
  }
  area.innerHTML = `
    <div class="proofread-text">${renderMarkedText(text, issues)}</div>
    <ol class="proofread-issues">
      ${list(issues, (issue, index) => `
        <li class="lt-${issue.kind}">
          <span class="lt-kind">${KIND_LABELS[issue.kind]}</span>
          „${escapeHtml(text.substr(issue.offset, issue.length))}“: ${escapeHtml(issue.message)}
          ${issue.replacements.length ? `<span class="row">${list(issue.replacements, (value) => `
            <button class="button button-outline button-small" data-action="writing-apply" data-issue="${index}"
                    data-value="${escapeHtml(value)}">${escapeHtml(value)}</button>`)}</span>` : ''}
        </li>`)}
    </ol>
    <p class="hint">Applied corrections are saved to your <a href="#fehlerheft">Fehlerheft</a>.
      Prüfung durch <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a></p>`;
}

async function runProofread(button) {
  const text = $('#writing-text').value;
  if (countWords(text) < 3) {
    showToast('Schreib zuerst ein paar Sätze.');
    return;
  }
  if (proofread.busy) return;
  proofread.busy = true;
  button.disabled = true;
  button.textContent = 'Prüfe …';
  try {
    proofread.issues = await checkGermanText(text);
    proofread.text = text;
    renderProofread();
  } catch (error) {
    const messages = {
      'rate-limit': 'Zu viele Prüfungen in kurzer Zeit. Warte eine Minute.',
      offline: 'Keine Verbindung zu LanguageTool. Bist du online?',
    };
    showToast(messages[error.code] ?? 'Die Prüfung hat nicht geklappt. Versuch es später noch einmal.');
  } finally {
    proofread.busy = false;
    button.textContent = 'Fehler prüfen';
    setTimeout(() => { button.disabled = false; }, PROOFREAD_PAUSE_MS);
  }
}

/** The sentence around a position, as context for the Fehlerheft. */
function sentenceAt(text, offset) {
  const start = Math.max(text.lastIndexOf('.', offset - 1), text.lastIndexOf('!', offset - 1), text.lastIndexOf('?', offset - 1)) + 1;
  const ends = ['.', '!', '?'].map((mark) => text.indexOf(mark, offset)).filter((index) => index >= 0);
  const end = ends.length ? Math.min(...ends) + 1 : text.length;
  return text.slice(start, end).trim();
}

/**
 * Replaces one marked mistake with a suggestion, saves it to the Fehlerheft
 * (style hints are not mistakes and are not saved) and shifts the remaining marks.
 */
function applySuggestion(button) {
  const textarea = $('#writing-text');
  if (textarea.value !== proofread.text) {
    showToast('Der Text wurde geändert – bitte noch einmal prüfen.');
    return;
  }
  const index = Number(button.dataset.issue);
  const issue = proofread.issues[index];
  const value = button.dataset.value;
  const text = proofread.text;
  const updated = text.slice(0, issue.offset) + value + text.slice(issue.offset + issue.length);
  const shift = value.length - issue.length;

  if (issue.kind !== 'style') {
    addMistakes([{
      original: text.substr(issue.offset, issue.length),
      correction: value,
      category: issue.category,
      explanation: issue.message,
      context: sentenceAt(text, issue.offset),
      source: 'languagetool',
      sessionId: sessionContext.session.id,
    }]);
  }

  proofread.issues = proofread.issues
    .filter((_, i) => i !== index)
    .map((other) => (other.offset > issue.offset ? { ...other, offset: other.offset + shift } : other));
  proofread.text = updated;
  textarea.value = updated;
  updateFeedback();
  renderProofread();
}

/* ---------- detailed feedback from Claude ---------- */

async function copyForClaude() {
  const text = $('#writing-text').value;
  if (countWords(text) < 3) {
    showToast('Schreib zuerst ein paar Sätze.');
    return;
  }
  const prompt = buildCorrectionPrompt(sessionContext.session, text);
  const area = $('#proofread-result');
  try {
    await navigator.clipboard.writeText(prompt);
    area.innerHTML = `
      <p class="text-correct">Kopiert ✓ Öffne Claude und füge den Text ein (Strg/⌘ + V).</p>
      <a class="button button-ink" href="${CLAUDE_URL}" target="_blank" rel="noopener">claude.ai öffnen ›</a>
      <h3>Danach: Fehler ins Fehlerheft</h3>
      ${renderCorrectionImport(sessionContext.session.id)}`;
  } catch {
    // Clipboard blocked: show the text to copy by hand.
    area.innerHTML = `
      <p class="hint">Kopieren war nicht erlaubt. Markiere den Text unten, kopiere ihn und füge ihn in
        <a href="${CLAUDE_URL}" target="_blank" rel="noopener">claude.ai</a> ein.</p>
      <textarea class="prompt-copy" readonly>${escapeHtml(prompt)}</textarea>`;
    area.querySelector('textarea').select();
  }
}

registerInputActions({ 'writing-input': updateFeedback });

registerActions({
  'writing-proofread': runProofread,
  'writing-apply': applySuggestion,
  'writing-copy-claude': copyForClaude,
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

/**
 * Fehlerheft: the learner's own mistakes, from LanguageTool suggestions they applied,
 * from Claude's corrections and from manual entries.
 *   - pattern overview: mistakes per category, with sessions that train each category
 *   - practice: due mistakes come back as "write it correctly" cards (spaced repetition)
 *   - list with delete, and a manual entry form
 */
import { LEVELS } from '../config.js';
import { getSession } from '../../data/index.js';
import { registerActions } from '../core/actions.js';
import { navigate } from '../core/router.js';
import { renderCorrectionImport } from '../components/correction-import.js';
import { umlautKeyboard } from '../components/shared.js';
import { CATEGORY_IDS, MISTAKE_CATEGORIES } from '../services/mistake-categories.js';
import {
  addMistakes, deleteMistake, dueReviewItems, getMistake, getMistakes, recordReview,
} from '../services/progress.js';
import { $, escapeHtml, list, showToast } from '../utils/dom.js';
import { isAcceptedAnswer } from '../utils/german.js';

const MAX_PRACTICE = 20;
let practice = [];

function sessionLink(id) {
  const session = getSession(id);
  return session
    ? `<a href="#${id}">${LEVELS[session.level].name}·${session.number} ${escapeHtml(session.grammarTopic)}</a>`
    : '';
}

function renderPatterns(mistakes) {
  if (mistakes.length === 0) return '<p class="muted">Noch keine Fehler gespeichert.</p>';
  const counts = new Map();
  for (const mistake of mistakes) counts.set(mistake.category, (counts.get(mistake.category) ?? 0) + (mistake.count ?? 1));
  const rows = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const max = rows[0][1];
  return list(rows, ([category, count]) => {
    const info = MISTAKE_CATEGORIES.find((item) => item.id === category);
    const links = (info?.practice ?? []).map(sessionLink).filter(Boolean);
    return `
      <div class="pattern-row">
        <span>${escapeHtml(category)}</span>
        <div class="bar"><i style="width:${Math.round((count / max) * 100)}%"></i></div>
        <b>${count}</b>
        ${links.length ? `<small>Üben: ${links.join(' · ')}</small>` : ''}
      </div>`;
  });
}

function renderList(mistakes) {
  if (mistakes.length === 0) return '';
  return `
    <ul class="mistake-list">
      ${list(mistakes, (mistake) => `
        <li>
          <div>
            <s>${escapeHtml(mistake.original)}</s> → <b>${escapeHtml(mistake.correction)}</b>
            ${mistake.count > 1 ? `<span class="tag-count">${mistake.count}×</span>` : ''}
            <div class="hint">${escapeHtml(mistake.category)}${mistake.explanation ? ` · ${escapeHtml(mistake.explanation)}` : ''}</div>
            ${mistake.context ? `<div class="hint">„${escapeHtml(mistake.context)}“</div>` : ''}
          </div>
          <button class="button button-outline button-small" data-action="mistake-delete" data-id="${mistake.id}"
                  aria-label="Löschen">✕</button>
        </li>`)}
    </ul>`;
}

function renderManualForm() {
  const options = list(CATEGORY_IDS, (id) => `<option value="${escapeHtml(id)}">${escapeHtml(id)}</option>`);
  return `
    <div class="manual-mistake">
      <input type="text" id="mistake-original" placeholder="Falsch, z. B. ich habe gefahren" aria-label="Falsch">
      <input type="text" id="mistake-correction" placeholder="Richtig, z. B. ich bin gefahren" aria-label="Richtig">
      <select id="mistake-category" aria-label="Kategorie">${options}</select>
      <input type="text" id="mistake-explanation" placeholder="Erklärung (optional)" aria-label="Erklärung">
      <button class="button button-ink button-small" data-action="mistake-add">Speichern</button>
    </div>`;
}

export function renderMistakeBook() {
  const mistakes = getMistakes();
  const due = dueReviewItems('mistake').length;
  return `
    <section class="band">
      <div class="container">
        <div class="section-header">
          <div><h2>Fehlerheft</h2>
            <span class="muted">Your own mistakes – from „Fehler prüfen“, Claude's corrections and your notes</span></div>
        </div>
        <div class="dashboard-grid">
          <section class="dashboard-card">
            <h3>Deine häufigsten Fehler</h3>
            ${renderPatterns(mistakes)}
          </section>
          <section class="review-card">
            <h3>Fehler üben</h3>
            <p>${due ? `<b>${due}</b> Fehler sind heute fällig.` : 'Heute ist nichts fällig.'}
              Each mistake comes back after 0, 1, 3, 7 and 14 days until you write it correctly every time.</p>
            <button class="button button-gold" data-action="mistake-practice" ${due ? '' : 'disabled'}>Jetzt üben</button>
            <div id="mistake-practice"></div>
          </section>
        </div>
        <section class="dashboard-card">
          <h3>Claudes Korrektur übernehmen</h3>
          ${renderCorrectionImport()}
        </section>
        <section class="dashboard-card">
          <h3>Fehler selbst eintragen</h3>
          ${renderManualForm()}
        </section>
        <section class="dashboard-card">
          <h3>Alle Fehler (${mistakes.length})</h3>
          ${renderList(mistakes)}
        </section>
      </div>
    </section>`;
}

function renderPractice() {
  return `
    ${umlautKeyboard()}
    ${list(practice, (mistake, index) => `
      <div class="exercise">
        <div class="hint">${escapeHtml(mistake.category)} · Falsch war: <s>${escapeHtml(mistake.original)}</s></div>
        <div class="row">
          <input type="text" class="grow" data-mistake-answer="${index}" autocomplete="off" autocapitalize="off"
                 spellcheck="false" aria-label="Richtig schreiben ${index + 1}" placeholder="Richtig schreiben …">
        </div>
        <div class="feedback" id="mistake-feedback-${index}"></div>
      </div>`)}
    <div class="row" id="mistake-practice-done">
      <button class="button button-ink" data-action="mistake-check">Prüfen</button>
    </div>`;
}

registerActions({
  'mistake-practice'() {
    practice = dueReviewItems('mistake').map((item) => getMistake(item.mistakeId)).filter(Boolean).slice(0, MAX_PRACTICE);
    if (practice.length === 0) return;
    $('#mistake-practice').innerHTML = renderPractice();
  },
  'mistake-check'() {
    let correct = 0;
    for (const input of document.querySelectorAll('[data-mistake-answer]')) {
      const index = Number(input.dataset.mistakeAnswer);
      const mistake = practice[index];
      const known = isAcceptedAnswer(input.value, [mistake.correction]);
      recordReview(`mistake:${mistake.id}`, known);
      input.classList.toggle('is-correct', known);
      input.classList.toggle('is-wrong', !known);
      input.disabled = true;
      $(`#mistake-feedback-${index}`).innerHTML = known
        ? '<span class="text-correct">Richtig ✓</span>'
        : `<span class="text-wrong">Richtig ist: ${escapeHtml(mistake.correction)}</span>${mistake.explanation ? ` <span class="hint">${escapeHtml(mistake.explanation)}</span>` : ''}`;
      if (known) correct += 1;
    }
    $('#mistake-practice-done').innerHTML = `
      <span class="counter">${correct} / ${practice.length} richtig</span>
      <button class="button button-outline" data-action="mistake-practice-close">Fertig</button>`;
    practice = [];
  },
  'mistake-practice-close'() {
    navigate('fehlerheft');
  },
  'mistake-add'() {
    const value = (id) => $(id).value.trim();
    const original = value('#mistake-original');
    const correction = value('#mistake-correction');
    if (!original || !correction) {
      showToast('Bitte „Falsch“ und „Richtig“ ausfüllen.');
      return;
    }
    addMistakes([{
      original, correction, category: value('#mistake-category'), explanation: value('#mistake-explanation'), source: 'manual',
    }]);
    showToast('Im Fehlerheft gespeichert ✓');
    navigate('fehlerheft');
  },
  'mistake-delete'(button) {
    deleteMistake(button.dataset.id);
    navigate('fehlerheft');
  },
});

document.addEventListener('mistakes-changed', () => {
  if (location.hash === '#fehlerheft') navigate('fehlerheft');
});

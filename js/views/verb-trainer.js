/**
 * Starke Verben: drill of irregular verbs (Präteritum and Perfekt) with spaced repetition.
 * A round has up to 10 verbs: due reviews first, then new verbs in list order (A2 before B1).
 * Both forms right → the verb moves up a box; one wrong → back to box 1.
 */
import { VERBS, getVerb } from '../../data/verbs.js';
import { registerActions, registerInputActions } from '../core/actions.js';
import { navigate } from '../core/router.js';
import { speakButton, umlautKeyboard } from '../components/shared.js';
import { dueReviewItems, recordVerbPractice, verbBox } from '../services/progress.js';
import { renderPracticeTabs } from '../components/practice-tabs.js';
import { $, escapeHtml, list } from '../utils/dom.js';
import { isVerbFormCorrect, normalizeAnswer } from '../utils/german.js';

const ROUND_SIZE = 10;
const filters = { level: 'all', search: '' };
let round = [];


function buildRound() {
  const due = dueReviewItems('verb').map((item) => getVerb(item.key.slice('verb:'.length))).filter(Boolean);
  const fresh = VERBS.filter((verb) => verbBox(verb.infinitive) === 0);
  return [...due, ...fresh].slice(0, ROUND_SIZE);
}

function stats() {
  const boxes = VERBS.map((verb) => verbBox(verb.infinitive));
  return {
    mastered: boxes.filter((box) => box > 5).length,
    learning: boxes.filter((box) => box > 0 && box <= 5).length,
    fresh: boxes.filter((box) => box === 0).length,
    due: dueReviewItems('verb').length,
  };
}

function renderRound() {
  return `
    ${umlautKeyboard()}
    <div class="verb-round">
      ${list(round, (verb, index) => `
        <div class="verb-card">
          <div class="verb-head">
            ${speakButton(verb.infinitive)}
            <b>${escapeHtml(verb.infinitive)}</b>
            <span class="hint">${escapeHtml(verb.english)}</span>
          </div>
          <label>Präteritum: er/sie
            <input type="text" data-verb-past="${index}" autocomplete="off" autocapitalize="off" spellcheck="false">
          </label>
          <label>Perfekt: er/sie
            <input type="text" data-verb-perfect="${index}" autocomplete="off" autocapitalize="off" spellcheck="false"
                   placeholder="hat/ist …">
          </label>
          <div class="feedback" id="verb-feedback-${index}"></div>
        </div>`)}
    </div>
    <div class="row" id="verb-round-done">
      <button class="button button-ink" data-action="verbs-check">Prüfen</button>
    </div>`;
}

function renderTable() {
  const search = normalizeAnswer(filters.search);
  const rows = VERBS.filter((verb) => (filters.level === 'all' || verb.level === filters.level)
    && (!search || normalizeAnswer(`${verb.infinitive} ${verb.english}`).includes(search)));
  const boxLabel = (box) => (box === 0 ? '–' : box > 5 ? '✓' : `Box ${box}`);
  return `
    <div class="table-wrap">
      <table class="verb-table">
        <thead><tr><th>Infinitiv</th><th>Präsens (er)</th><th>Präteritum</th><th>Perfekt</th><th>English</th><th></th></tr></thead>
        <tbody>
          ${list(rows, (verb) => `
            <tr>
              <td><b>${escapeHtml(verb.infinitive)}</b> <small>${verb.level}</small></td>
              <td>${escapeHtml(verb.present || '–')}</td>
              <td>${escapeHtml(verb.past)}</td>
              <td>${escapeHtml(verb.perfect)}</td>
              <td>${escapeHtml(verb.english)}</td>
              <td class="verb-box">${boxLabel(verbBox(verb.infinitive))}</td>
            </tr>`)}
        </tbody>
      </table>
    </div>`;
}

function renderStats() {
  const { mastered, learning, fresh, due } = stats();
  const stat = (value, label) => `<div class="stat"><b>${value}</b><span>${label}</span></div>`;
  return `${stat(mastered, 'gemeistert')}${stat(learning, 'in Arbeit')}${stat(fresh, 'neu')}${stat(due, 'heute fällig')}`;
}

export function renderVerbTrainer() {
  return `
    <section class="band">
      <div class="container">
        ${renderPracticeTabs('verben')}
        <div class="section-header">
          <div><h2>Starke Verben</h2>
            <span class="muted">${VERBS.length} irregular verbs for A2–B1 · Präteritum and Perfekt</span></div>
        </div>
        <div class="stats" id="verb-stats">${renderStats()}</div>
        <div class="panel">
          <h3 class="no-margin-top">Runde: ${ROUND_SIZE} Verben</h3>
          <p class="muted">Due verbs come first, then new ones. Type both forms for er/sie/es, e.g. „ging“ and „ist gegangen“.</p>
          <button class="button button-gold" data-action="verbs-start">Runde starten</button>
          <div id="verb-round"></div>
        </div>
        <div class="panel">
          <div class="bank-filters">
            <input type="text" data-input-action="verbs-search" placeholder="Suchen …" aria-label="Verb suchen"
                   value="${escapeHtml(filters.search)}">
            <select data-input-action="verbs-level" aria-label="Niveau">
              ${list([['all', 'Alle'], ['A2', 'A2'], ['B1', 'B1']], ([value, label]) =>
                `<option value="${value}" ${filters.level === value ? 'selected' : ''}>${label}</option>`)}
            </select>
          </div>
          <div id="verb-table">${renderTable()}</div>
        </div>
      </div>
    </section>`;
}

registerInputActions({
  'verbs-search'(input) { filters.search = input.value; $('#verb-table').innerHTML = renderTable(); },
  'verbs-level'(select) { filters.level = select.value; $('#verb-table').innerHTML = renderTable(); },
});

registerActions({
  'verbs-start'() {
    round = buildRound();
    $('#verb-round').innerHTML = round.length ? renderRound() : '<p class="text-correct">Alle Verben gemeistert ✓</p>';
    document.querySelector('[data-verb-past="0"]')?.focus();
  },
  'verbs-check'() {
    let correct = 0;
    round.forEach((verb, index) => {
      const past = $(`[data-verb-past="${index}"]`);
      const perfect = $(`[data-verb-perfect="${index}"]`);
      const pastOk = isVerbFormCorrect(past.value, verb.past);
      const perfectOk = isVerbFormCorrect(perfect.value, verb.perfect);
      for (const [input, ok] of [[past, pastOk], [perfect, perfectOk]]) {
        input.classList.toggle('is-correct', ok);
        input.classList.toggle('is-wrong', !ok);
        input.disabled = true;
      }
      recordVerbPractice(verb.infinitive, pastOk && perfectOk);
      if (pastOk && perfectOk) correct += 1;
      $(`#verb-feedback-${index}`).innerHTML = pastOk && perfectOk
        ? '<span class="text-correct">Richtig ✓</span>'
        : `<span class="text-wrong">${escapeHtml(verb.infinitive)}${verb.present ? ` – ${escapeHtml(verb.present)}` : ''}
             – ${escapeHtml(verb.past)} – ${escapeHtml(verb.perfect)}</span>`;
    });
    $('#verb-stats').innerHTML = renderStats();
    $('#verb-table').innerHTML = renderTable();
    $('#verb-round-done').innerHTML = `
      <span class="counter">${correct} / ${round.length} richtig</span>
      <button class="button button-ink" data-action="verbs-next">Nächste Runde</button>`;
    round = [];
  },
  'verbs-next'() {
    navigate('verben');
    setTimeout(() => document.querySelector('[data-action="verbs-start"]')?.click(), 0);
  },
});

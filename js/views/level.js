/**
 * Level page: the 12 stations of one line with their progress.
 */
import { LEVELS, LEVEL_TEST, STEPS } from '../config.js';
import { getSessionsByLevel } from '../../data/index.js';
import { isSessionCompleted, isStepCompleted, testResult } from '../services/progress.js';
import { escapeHtml, list } from '../utils/dom.js';

function renderStation(session) {
  const pips = list(STEPS, (step) => `<i class="${isStepCompleted(session.id, step.id) ? 'is-done' : ''}"></i>`);
  return `
    <a class="station-row ${isSessionCompleted(session.id) ? 'is-complete' : ''}" href="#${session.id}">
      <span class="station-number">${session.number}</span>
      <div>
        <h3>${escapeHtml(session.title)}</h3>
        <p>${escapeHtml(session.theme)} · <b>${escapeHtml(session.grammarTopic)}</b></p>
        <p class="station-meta">
          ${escapeHtml(session.cefr)}${session.grammarFocus === 'receptive' ? ' · rezeptiv' : ''} · ${escapeHtml(session.domain)}
          ${session.checkpoint ? ' · <b>Modulabschluss</b>' : ''}
        </p>
      </div>
      <div class="pips" aria-label="Fortschritt">${pips}</div>
    </a>`;
}

function renderTestStation(levelId) {
  const level = LEVELS[levelId];
  const result = testResult(levelId);
  const status = result
    ? `Bestes Ergebnis ${result.best} %${result.passed ? ' · bestanden ✓' : ` · ${LEVEL_TEST.passMark} % zum Bestehen`}`
    : `Prüfungssimulation · ${LEVEL_TEST.passMark} % zum Bestehen`;
  return `
    <a class="station-row station-test ${result?.passed ? 'is-complete' : ''}" href="#${levelId}-test">
      <span class="station-number">✎</span>
      <div>
        <h3>Modultest ${level.name}</h3>
        <p>Wortschatz, Grammatik, Lesen und Hören aus allen Stationen dieser Linie</p>
        <p class="station-meta">${status}</p>
      </div>
    </a>`;
}

export function renderLevel(levelId) {
  const level = LEVELS[levelId];
  return `
    <section class="band">
      <div class="container" style="--line-color:${level.color}">
        <div class="level-header">
          <div class="breadcrumb"><a href="#">Liniennetz</a> › Linie ${level.name}</div>
          <h1>${level.name} · ${level.title}</h1>
          <p class="lead">GER ${level.cefrBand} · ${level.description}</p>
          <ul class="level-goals">${list(level.canDo, (goal) => `<li>${goal}</li>`)}</ul>
        </div>
        <div class="station-list">
          ${list(getSessionsByLevel(levelId), renderStation)}
          ${renderTestStation(levelId)}
        </div>
      </div>
    </section>`;
}

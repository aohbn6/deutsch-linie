/**
 * Level page: the 12 stations of one line with their progress.
 */
import { LEVELS, STEPS } from '../config.js';
import { getSessionsByLevel } from '../../data/index.js';
import { isSessionCompleted, isStepCompleted } from '../services/progress.js';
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
        <div class="station-list">${list(getSessionsByLevel(levelId), renderStation)}</div>
      </div>
    </section>`;
}

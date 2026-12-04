/**
 * Session page: header, step navigation and the panel of the active step.
 */
import { LEVELS, STEPS } from '../config.js';
import { getNeighbours, getSession, getSessionsByLevel } from '../../data/index.js';
import { followUpsOf, prerequisitesOf } from '../../data/curriculum.js';
import { registerActions } from '../core/actions.js';
import { installHooks, sessionContext, setMode } from '../core/session-context.js';
import { bestScore, isStepCompleted, setLastSession } from '../services/progress.js';
import { $, escapeHtml, list } from '../utils/dom.js';

import * as vocabularyStep from '../components/steps/vocabulary.js';
import * as grammarStep from '../components/steps/grammar.js';
import * as listeningStep from '../components/steps/listening.js';
import * as readingStep from '../components/steps/reading.js';
import * as speakingStep from '../components/steps/speaking.js';
import * as writingStep from '../components/steps/writing.js';
import * as dialogueStep from '../components/steps/dialogue.js';
import * as quizStep from '../components/steps/quiz.js';
import * as gamesStep from '../components/steps/games.js';

const STEP_COMPONENTS = {
  vocabulary: vocabularyStep,
  grammar: grammarStep,
  listening: listeningStep,
  reading: readingStep,
  writing: writingStep,
  dialogue: dialogueStep,
  speaking: speakingStep,
  quiz: quizStep,
  games: gamesStep,
};

function renderStepNav() {
  const nav = $('#step-nav');
  if (!nav) return;
  const { session, stepId } = sessionContext;
  nav.innerHTML = list(STEPS, (step, index) => {
    const done = isStepCompleted(session.id, step.id);
    const best = bestScore(session.id, step.id);
    const status = !done && best !== undefined ? ` · ${best} %` : '';
    return `
      <button data-action="open-step" data-step="${step.id}"
              class="${step.id === stepId ? 'is-active' : ''} ${done ? 'is-done' : ''}"
              aria-current="${step.id === stepId ? 'step' : 'false'}">
        <i>${done ? '✓' : index + 1}</i>
        <span>${step.label}<small>${step.phase}${status}</small></span>
      </button>`;
  });
}

function sessionLink(id) {
  const target = getSession(id);
  return `<a href="#${target.id}">${LEVELS[target.level].name} · ${target.number} ${escapeHtml(target.grammarTopic)}</a>`;
}

/** Learning objectives, CEFR placement and where the session sits in the progression. */
function renderObjectives(session) {
  const receptive = session.grammarFocus === 'receptive';
  const prerequisites = prerequisitesOf(session.id);
  const followUps = followUpsOf(session.id);
  return `
    <details class="objectives" open>
      <summary>Lernziele</summary>
      <ul>${list(session.objectives, (objective) => `<li>${escapeHtml(objective)}</li>`)}</ul>
      <dl class="objectives-meta">
        <div><dt>Niveau</dt><dd>${escapeHtml(session.cefr)}${receptive ? ' · rezeptiv (erkennen und verstehen)' : ''}</dd></div>
        <div><dt>Themenbereich</dt><dd>${escapeHtml(session.domain)}</dd></div>
        <div><dt>Prüfungsbezug</dt><dd>${escapeHtml(session.examFocus)}</dd></div>
        ${prerequisites.length ? `<div><dt>Baut auf</dt><dd>${list(prerequisites, sessionLink)}</dd></div>` : ''}
        ${followUps.length ? `<div><dt>Geht weiter in</dt><dd>${list(followUps, sessionLink)}</dd></div>` : ''}
      </dl>
    </details>`;
}

function renderPanelFooter(session) {
  const stepIndex = STEPS.findIndex((step) => step.id === sessionContext.stepId);
  const nextStep = STEPS[stepIndex + 1];
  if (nextStep) {
    return `<button class="button button-ink" data-action="open-step" data-step="${nextStep.id}">Weiter: ${nextStep.label} ›</button>`;
  }
  const { next } = getNeighbours(session);
  if (!next) {
    return `<a class="button button-gold" href="#${session.level}-test">Weiter zum Modultest ${LEVELS[session.level].name} ›</a>`;
  }
  return `<a class="button button-ink" href="#${next.id}">Nächste Station: ${escapeHtml(next.title)} ›</a>`;
}

let activeComponent = null;

function renderPanel() {
  const panel = $('#step-panel');
  if (!panel) return;
  const { session, stepId, mode } = sessionContext;
  const component = STEP_COMPONENTS[stepId];
  if (activeComponent && activeComponent !== component) activeComponent.leave?.();
  activeComponent = component;

  panel.innerHTML = `
    ${component.render(session, mode ?? undefined)}
    <div class="panel-footer">${renderPanelFooter(session)}</div>`;
  component.afterRender?.(session);
}

/**
 * @param {string} sessionId
 * @param {string} [stepId] step to open; defaults to the first step for a new session
 */
export function renderSession(sessionId, stepId) {
  const session = getSession(sessionId);
  const isNewSession = sessionContext.session?.id !== sessionId;

  sessionContext.session = session;
  if (stepId) {
    sessionContext.stepId = stepId;
    sessionContext.mode = null;
  } else if (isNewSession) {
    sessionContext.stepId = STEPS[0].id;
    sessionContext.mode = null;
  }
  setLastSession(sessionId);

  const level = LEVELS[session.level];
  const { previous, next } = getNeighbours(session);
  const neighbourLink = (target, label) =>
    target ? `<a class="button button-ghost button-small" href="#${target.id}">${label}</a>` : '';

  return `
    <section class="band">
      <div class="container" style="--line-color:${level.color}">
        <div class="breadcrumb">
          <a href="#">Liniennetz</a> › <a href="#${session.level}">Linie ${level.name}</a> › Station ${session.number}
        </div>
        <div class="session-header">
          <div>
            <h1>${escapeHtml(session.title)}</h1>
            <div class="tags">
              <span class="tag tag-level">${level.name} · ${session.number}/${getSessionsByLevel(session.level).length}</span>
              <span class="tag">${escapeHtml(session.theme)}</span>
              <span class="tag">Grammatik: ${escapeHtml(session.grammarTopic)}</span>
              <span class="tag">${escapeHtml(session.cefr)}${session.grammarFocus === 'receptive' ? ' · rezeptiv' : ''}</span>
              ${session.checkpoint ? '<span class="tag tag-checkpoint">Modulabschluss</span>' : ''}
            </div>
          </div>
          <div class="row">
            ${neighbourLink(previous, `‹ ${previous?.number}`)}
            ${neighbourLink(next, `${next?.number} ›`)}
          </div>
        </div>
        ${renderObjectives(session)}
        <nav class="step-nav" id="step-nav" aria-label="Teile der Station"></nav>
        <div class="panel" id="step-panel"></div>
      </div>
    </section>`;
}

export function mountSession() {
  installHooks({ renderPanel, renderStepNav });
  renderStepNav();
  renderPanel();
}

registerActions({
  'open-step'(button) {
    sessionContext.stepId = button.dataset.step;
    sessionContext.mode = null;
    renderStepNav();
    renderPanel();
    $('#step-nav').scrollIntoView({ block: 'start', behavior: 'smooth' });
  },
  'set-mode'(button) {
    setMode(button.dataset.mode);
  },
});

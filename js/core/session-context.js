/**
 * Shared state of the session page: which session and step are open,
 * which sub-mode a step shows, and how to repaint the page parts.
 * The session view installs the repaint hooks; components call the helpers.
 */
import { completeStep, recordQuizScore } from '../services/progress.js';
import { showToast } from '../utils/dom.js';

export const sessionContext = {
  session: null,
  stepId: 'vocabulary',
  /** Sub-view inside a step, e.g. 'list' or 'flashcards' in Wortschatz. */
  mode: null,
};

const hooks = {
  renderPanel: () => {},
  renderStepNav: () => {},
};

export function installHooks(newHooks) {
  Object.assign(hooks, newHooks);
}

export function renderPanel() {
  hooks.renderPanel();
}

export function setMode(mode) {
  sessionContext.mode = mode;
  hooks.renderPanel();
}

function afterProgressChange(sessionFinished) {
  hooks.renderStepNav();
  if (sessionFinished) showToast('Station geschafft! Alle 7 Teile erledigt.');
}

export function markStepDone(stepId) {
  afterProgressChange(completeStep(sessionContext.session.id, stepId));
}

export function saveQuizResult(quizId, percent) {
  afterProgressChange(recordQuizScore(sessionContext.session.id, quizId, percent));
}

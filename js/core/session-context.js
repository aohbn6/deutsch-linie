/**
 * Shared state of the session page: which session and step are open,
 * which sub-mode a step shows, and how to repaint the page parts.
 * The session view installs the repaint hooks; components report results here.
 */
import { STEPS } from '../config.js';
import { addGrammarReview, addToReview, recordQuizScore, recordStepResult } from '../services/progress.js';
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

export function refreshStepNav() {
  hooks.renderStepNav();
}

export function setMode(mode) {
  sessionContext.mode = mode;
  hooks.renderPanel();
}

function announce({ passed, threshold, sessionFinished }, percent, label) {
  hooks.renderStepNav();
  if (sessionFinished) {
    showToast(`Station geschafft! Alle ${STEPS.length} Teile gemeistert.`);
  } else if (passed) {
    showToast(`${label} gemeistert ✓ (${Math.round(percent)} %)`);
  } else {
    showToast(`${Math.round(percent)} % – zum Abschließen brauchst du mindestens ${threshold} %. Versuch es noch einmal.`);
  }
}

/**
 * Reports the result of a step in percent. The step is ticked only when the
 * mastery threshold for that step is reached (see MASTERY in config.js).
 */
export function submitStepResult(stepId, percent, label = 'Teil') {
  const result = recordStepResult(sessionContext.session.id, stepId, percent);
  announce(result, percent, label);
  return result.passed;
}

export function saveQuizResult(quizId, percent) {
  const result = recordQuizScore(sessionContext.session.id, quizId, percent);
  hooks.renderStepNav();
  if (result.sessionFinished) showToast(`Station geschafft! Alle ${STEPS.length} Teile gemeistert.`);
  else if (result.quizStepDone) showToast('Alle drei Quizze bestanden ✓');
  return result;
}

/** Puts a vocabulary entry of the open session into the review queue. */
export function reviewLater(entry) {
  addToReview(sessionContext.session.id, entry.word);
}

/** Puts a grammar exercise of the open session into the review queue. */
export function reviewGrammarLater(exerciseIndex) {
  addGrammarReview(sessionContext.session.id, exerciseIndex);
}

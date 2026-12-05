/**
 * Entry point: renders the page for the current route and wires global controls.
 */
import { LEVELS, LEVEL_ORDER } from './config.js';
import { attachActionListeners, registerActions } from './core/actions.js';
import { navigate, parseRoute } from './core/router.js';
import { refreshStepNav, sessionContext } from './core/session-context.js';
import { getSyncStatus, onRemoteProgress, onSyncStatusChange, startCloudSync } from './services/cloud-sync.js';
import { isSlowSpeech, resetProgress, setSlowSpeech } from './services/progress.js';
import { setSlowMode, speak, stopSpeaking } from './services/speech.js';
import { $, $$, list, showToast } from './utils/dom.js';

import { renderHome } from './views/home.js';
import { renderLevel } from './views/level.js';
import { renderLevelTest } from './views/level-test.js';
import { mountSession, renderSession } from './views/session.js';
import { mountVocabularyBank, renderVocabularyBank } from './views/vocabulary-bank.js';
import { renderGrammarIndex } from './views/grammar-index.js';
import { renderCurriculum } from './views/curriculum.js';
import { renderMistakeBook } from './views/mistake-book.js';
import { renderVerbTrainer } from './views/verb-trainer.js';
import { renderEveryday } from './views/everyday.js';
import { renderWordOrderTrainer } from './views/word-order-trainer.js';
import { PRACTICE_ROUTES } from './components/practice-tabs.js';
import { renderProgressDashboard, renderSyncPanel } from './views/progress-dashboard.js';

const RESET_CONFIRM_TIMEOUT = 4000;

/** Step to open on the next session render (set by the grammar index). */
let requestedStep = null;

function renderNavigation(route) {
  const activeLevel = route.levelId ?? route.sessionId?.split('-')[0];
  const levelLinks = list(LEVEL_ORDER, (id) => `
    <a href="#${id}" class="${activeLevel === id ? 'is-active' : ''}">
      <b style="background:${LEVELS[id].color}"></b>${LEVELS[id].name}
    </a>`);
  $('#main-nav').innerHTML = `${levelLinks}
    <a href="#wortschatz" class="${PRACTICE_ROUTES.includes(route.name) ? 'is-active' : ''}">Üben</a>
    <a href="#grammatik" class="${route.name === 'grammar-index' ? 'is-active' : ''}">Grammatik</a>
    <a href="#fehlerheft" class="${route.name === 'mistake-book' ? 'is-active' : ''}">Fehlerheft</a>
    <a href="#fortschritt" class="${route.name === 'progress' ? 'is-active' : ''}">Fortschritt</a>`;
}

function renderRoute({ keepScroll = false } = {}) {
  stopSpeaking();
  const route = parseRoute();
  const app = $('#app');

  switch (route.name) {
    case 'session':
      app.innerHTML = renderSession(route.sessionId, requestedStep);
      requestedStep = null;
      mountSession();
      break;
    case 'level':
      app.innerHTML = renderLevel(route.levelId);
      break;
    case 'level-test':
      app.innerHTML = renderLevelTest(route.levelId);
      break;
    case 'vocabulary-bank':
      app.innerHTML = renderVocabularyBank();
      mountVocabularyBank();
      break;
    case 'grammar-index':
      app.innerHTML = renderGrammarIndex();
      break;
    case 'curriculum':
      app.innerHTML = renderCurriculum();
      break;
    case 'progress':
      app.innerHTML = renderProgressDashboard();
      break;
    case 'mistake-book':
      app.innerHTML = renderMistakeBook();
      break;
    case 'verb-trainer':
      app.innerHTML = renderVerbTrainer();
      break;
    case 'everyday':
      app.innerHTML = renderEveryday();
      break;
    case 'word-order':
      app.innerHTML = renderWordOrderTrainer();
      break;
    default:
      app.innerHTML = renderHome();
  }

  if (route.name !== 'session') sessionContext.session = null;
  renderNavigation(route);
  if (!keepScroll) window.scrollTo(0, 0);
}

const SYNC_LABELS = {
  local: 'Fortschritt: nur dieser Browser',
  'needs-key': 'Fortschritt: nur dieser Browser – Sync einrichten ›',
  connecting: 'Fortschritt: verbinde …',
  synced: 'Fortschritt: auf allen Geräten synchronisiert',
  saving: 'Fortschritt: wird gespeichert …',
  offline: 'Fortschritt: offline – wird später synchronisiert',
};

function renderSyncStatus(status = getSyncStatus()) {
  const element = $('#sync-status');
  element.dataset.status = status;
  element.textContent = SYNC_LABELS[status];
  if (location.hash === '#fortschritt') renderSyncPanel();
}

/** Progress from another device arrived: refresh what is on screen without losing input. */
function showRemoteProgress() {
  const { name } = parseRoute();
  if (name === 'session') refreshStepNav();
  else if (!['level-test', 'mistake-book', 'verb-trainer', 'vocabulary-bank', 'everyday', 'word-order'].includes(name)) renderRoute({ keepScroll: true });
}

function renderSpeedToggle() {
  for (const button of $$('[data-action="set-speed"]')) {
    button.classList.toggle('is-active', (button.dataset.speed === 'slow') === isSlowSpeech());
  }
}

registerActions({
  'set-speed'(button) {
    const slow = button.dataset.speed === 'slow';
    setSlowSpeech(slow);
    setSlowMode(slow);
    renderSpeedToggle();
    speak(slow ? 'Langsam und deutlich.' : 'Normales Tempo.');
  },

  'reset-progress'(button) {
    if (button.dataset.confirming) {
      resetProgress();
      showToast('Fortschritt gelöscht');
      renderRoute();
      return;
    }
    const originalLabel = button.textContent;
    button.dataset.confirming = 'true';
    button.textContent = 'Wirklich löschen? Nochmal tippen';
    setTimeout(() => {
      delete button.dataset.confirming;
      button.textContent = originalLabel;
    }, RESET_CONFIRM_TIMEOUT);
  },

  'open-grammar'(link) {
    requestedStep = 'grammar';
    navigate(link.dataset.session);
  },
});

setSlowMode(isSlowSpeech());
renderSpeedToggle();
attachActionListeners();
window.addEventListener('hashchange', () => renderRoute());
renderRoute();

onSyncStatusChange(renderSyncStatus);
onRemoteProgress(showRemoteProgress);
renderSyncStatus();
startCloudSync();

/**
 * "Mein Fortschritt": overall progress, recommended next session, study streak,
 * spaced-repetition review, mastery per grammar strand, weak spots and backup.
 */
import { LEVELS, LEVEL_ORDER, LEVEL_TEST, MAIN_LEVELS, MASTERY, STEPS } from '../config.js';
import { SESSIONS, getSession, getSessionsByLevel } from '../../data/index.js';
import { STRANDS, prerequisitesOf } from '../../data/curriculum.js';
import { registerActions } from '../core/actions.js';
import { navigate } from '../core/router.js';
import {
  activeDayCount, allQuizScores, bestScore, completedStepCount, currentStreak, dueReviewItems,
  exportProgress, importProgress, isSessionCompleted, isStepCompleted, recentActivity, recordReview,
  reviewBoxCounts, testResult, getCustomWords,
} from '../services/progress.js';
import { isAcceptedAnswer } from '../utils/german.js';
import { umlautKeyboard } from '../components/shared.js';
import { createDeck, clearDeck, renderDeck } from '../components/flashcards.js';
import { $, escapeHtml, list, showToast } from '../utils/dom.js';
import {
  forgetSyncKey, generateSyncKey, getSyncKey, getSyncStatus, getSyncTransport, isSyncServerAvailable, useSyncKey,
} from '../services/cloud-sync.js';

const MAX_REVIEW_CARDS = 25;

/* ---------- calculations ---------- */

function percentOfSteps(sessions) {
  if (sessions.length === 0) return 0;
  const done = sessions.reduce((sum, session) => sum + completedStepCount(session.id), 0);
  return Math.round((done / (sessions.length * STEPS.length)) * 100);
}

/** First session in course order that is not yet fully mastered. */
export function recommendedSession() {
  return SESSIONS.find((session) => !isSessionCompleted(session.id)) ?? null;
}

/**
 * What to do next, in course order: the first unfinished session, or — once every
 * session of a level is mastered — that level's Modultest until it is passed.
 * @returns {{ kind: 'session', session } | { kind: 'test', levelId } | null}
 */
export function recommendedStep(levels = MAIN_LEVELS) {
  for (const levelId of levels) {
    const open = getSessionsByLevel(levelId).find((session) => !isSessionCompleted(session.id));
    if (open) return { kind: 'session', session: open };
    if (!testResult(levelId)?.passed) return { kind: 'test', levelId };
  }
  return null;
}

function weakSpots() {
  const spots = [];
  for (const session of SESSIONS) {
    for (const step of STEPS) {
      const best = bestScore(session.id, step.id);
      if (best !== undefined && !isStepCompleted(session.id, step.id)) {
        spots.push({ session, step, best });
      }
    }
  }
  return spots.sort((a, b) => a.best - b.best).slice(0, 8);
}

function findVocabularyEntry(item) {
  if (item.sessionId === 'own') return getCustomWords().find((entry) => entry.word === item.word) ?? null;
  return getSession(item.sessionId)?.vocabulary.find((entry) => entry.word === item.word) ?? null;
}

function findGrammarExercise(item) {
  const exercise = getSession(item.sessionId)?.grammar.exercises[item.exercise];
  return exercise ? { ...item, exercise } : null;
}

/* ---------- rendering ---------- */

function renderStats() {
  const quizScores = allQuizScores();
  const averageQuiz = quizScores.length
    ? `${Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)} %`
    : '–';
  const stat = (value, label) => `<div class="stat"><b>${value}</b><span>${label}</span></div>`;
  return `
    <div class="stats">
      ${stat(`${percentOfSteps(SESSIONS)} %`, 'Kurs geschafft')}
      ${stat(`${SESSIONS.filter((s) => isSessionCompleted(s.id)).length} / ${SESSIONS.length}`, 'Stationen gemeistert')}
      ${stat(averageQuiz, 'Ø Quiz-Ergebnis')}
      ${stat(currentStreak(), 'Tage in Folge')}
      ${stat(activeDayCount(), 'Lerntage insgesamt')}
    </div>
    <div class="activity" aria-label="Lerntage der letzten zwei Wochen">
      ${list(recentActivity(14), (day) => `<i class="${day.active ? 'is-active' : ''}" title="${day.date}"></i>`)}
      <span class="hint">letzte 14 Tage</span>
    </div>`;
}

function renderNext() {
  const step = recommendedStep();
  if (!step) {
    return `<div class="next-card"><h3>Alle ${MAIN_LEVELS.length} Linien bis B1 und ihre Modultests geschafft</h3>
      <p>Zeit für die B1-Prüfung. Wiederhole schwache Wörter und Grammatik unten.</p></div>`;
  }
  if (step.kind === 'test') {
    const level = LEVELS[step.levelId];
    const result = testResult(step.levelId);
    return `
      <div class="next-card" style="--line-color:${level.color}">
        <div class="hint">Empfohlen als Nächstes</div>
        <h3>Modultest ${level.name}</h3>
        <p>Alle Stationen der Linie sind gemeistert. Zeig im Test, dass du das Niveau sicher beherrschst
          (${LEVEL_TEST.passMark} % zum Bestehen${result ? `, bisher ${result.best} %` : ''}).</p>
        <a class="button button-ink" href="#${step.levelId}-test">Test starten ›</a>
      </div>`;
  }
  const next = step.session;
  const level = LEVELS[next.level];
  const missing = prerequisitesOf(next.id).filter((id) => !isSessionCompleted(id)).map(getSession);
  const openSteps = STEPS.filter((s) => !isStepCompleted(next.id, s.id)).map((s) => s.label);

  return `
    <div class="next-card" style="--line-color:${level.color}">
      <div class="hint">Empfohlen als Nächstes</div>
      <h3>${level.name} · ${next.number} ${escapeHtml(next.title)}</h3>
      <p>${escapeHtml(next.grammarTopic)} · offen: ${openSteps.join(', ')}</p>
      ${missing.length ? `<p class="hint">Tipp: Diese Station baut auf
        ${list(missing, (s) => `<a href="#${s.id}">${LEVELS[s.level].name} · ${s.number} ${escapeHtml(s.title)}</a>`)} auf.</p>` : ''}
      <a class="button button-ink" href="#${next.id}">Station öffnen ›</a>
      ${renderParallelNext()}
    </div>`;
}

/** Next step on each parallel line (Beruf), shown next to the main recommendation. */
function renderParallelNext() {
  return list(LEVEL_ORDER.filter((id) => LEVELS[id].parallel), (levelId) => {
    const level = LEVELS[levelId];
    const step = recommendedStep([levelId]);
    if (!step) return `<p class="hint">Linie ${level.name}: alles geschafft ✓</p>`;
    const link = step.kind === 'test'
      ? `<a href="#${levelId}-test">Modultest ${level.name}</a>`
      : `<a href="#${step.session.id}">${level.name} · ${step.session.number} ${escapeHtml(step.session.title)}</a>`;
    return `<p class="parallel-next" style="--line-color:${level.color}">Parallel: ${link}</p>`;
  });
}

function renderReview() {
  const dueWords = dueReviewItems('word');
  const dueGrammar = dueReviewItems('grammar');
  const boxes = reviewBoxCounts();
  const total = boxes.reduce((a, b) => a + b, 0);
  const dueText = dueWords.length || dueGrammar.length
    ? `Heute fällig: <b>${dueWords.length}</b> Wörter und <b>${dueGrammar.length}</b> Grammatikaufgaben.`
    : 'Heute ist nichts fällig.';
  return `
    <div class="review-card">
      <h3>Wiederholung</h3>
      <p>${dueText}
         ${total ? `${total} Karten in deinen Lernboxen.` : 'Nicht gewusste Wörter und falsche Grammatikaufgaben landen hier.'}</p>
      <div class="boxes" aria-label="Lernboxen">
        ${list(boxes, (count, index) => `<div><b>${count}</b><span>Box ${index + 1}</span></div>`)}
      </div>
      <div class="row">
        <button class="button button-gold" data-action="review-start" ${dueWords.length ? '' : 'disabled'}>Wörter wiederholen</button>
        <button class="button button-gold" data-action="review-grammar-start" ${dueGrammar.length ? '' : 'disabled'}>Grammatik wiederholen</button>
      </div>
      <p class="hint">Außerdem fällig: <a href="#fehlerheft">${dueReviewItems('mistake').length} Fehler im Fehlerheft</a> ·
        <a href="#verben">${dueReviewItems('verb').length} starke Verben</a></p>
      <div id="review-area"></div>
    </div>`;
}

function renderLevels() {
  return list(LEVEL_ORDER, (levelId) => {
    const level = LEVELS[levelId];
    const percent = percentOfSteps(getSessionsByLevel(levelId));
    const test = testResult(levelId);
    const testLabel = test ? `Modultest ${test.best} %${test.passed ? ' ✓' : ''}` : 'Modultest offen';
    return `
      <a class="progress-row" href="#${levelId}" style="--line-color:${level.color}">
        <span>${level.name} · ${level.title}<small>${testLabel}</small></span>
        <div class="bar"><i style="width:${percent}%"></i></div>
        <b>${percent} %</b>
      </a>`;
  });
}

function renderStrands() {
  return list(STRANDS, (strand) => {
    const done = strand.sessions.filter(isSessionCompleted).length;
    const percent = Math.round((done / strand.sessions.length) * 100);
    return `
      <div class="progress-row">
        <span>${escapeHtml(strand.title)}</span>
        <div class="bar"><i style="width:${percent}%"></i></div>
        <b>${done}/${strand.sessions.length}</b>
      </div>`;
  });
}

function renderWeakSpots() {
  const spots = weakSpots();
  if (spots.length === 0) return '<p class="muted">Noch keine offenen Versuche – weiter so.</p>';
  return `
    <ul class="weak-spots">
      ${list(spots, ({ session, step, best }) => `
        <li>
          <a href="#${session.id}">${LEVELS[session.level].name} · ${session.number} ${escapeHtml(session.title)}</a>
          — ${step.label}: <b>${best} %</b> (Ziel ${MASTERY[step.id]} %)
        </li>`)}
    </ul>`;
}

/** The sync key stays visible once the learner chose to see it (until they leave the page). */
let keyRevealed = false;

function syncPanelContent() {
  const transport = getSyncTransport();

  if (transport === 'claude') {
    return `<p>Your progress syncs automatically through your Claude account on every browser where you are signed in.</p>`;
  }

  if (transport === 'server') {
    return `
      <p>This device is connected. Enter the same sync key on your other browsers and devices.</p>
      <div class="row">
        <code class="sync-key" id="sync-key-display">${keyRevealed ? escapeHtml(getSyncKey() ?? '') : '••••••-••••••-••••••-••••••'}</code>
        <button class="button button-outline button-small" data-action="sync-key-show">Schlüssel anzeigen und kopieren</button>
        <button class="button button-outline button-small" data-action="sync-disconnect">Dieses Gerät trennen</button>
      </div>
      <p class="hint">The key is like a password for your progress: share it with nobody.</p>`;
  }

  if (isSyncServerAvailable()) {
    return `
      <p>Sync your progress across all your browsers and devices.</p>
      <ol class="sync-steps">
        <li><b>First device:</b> create a sync key.
          <div class="row"><button class="button button-gold button-small" data-action="sync-create">Neuen Sync-Schlüssel erstellen</button></div>
        </li>
        <li><b>Other devices:</b> enter the same key.
          <div class="row">
            <input type="text" id="sync-key-input" placeholder="XXXXXX-XXXXXX-XXXXXX-XXXXXX" autocomplete="off"
                   autocapitalize="characters" spellcheck="false" aria-label="Sync-Schlüssel">
            <button class="button button-ink button-small" data-action="sync-connect">Verbinden</button>
          </div>
        </li>
      </ol>
      <p class="hint">Progress already in this browser is kept and merged with the cloud copy.</p>`;
  }

  return `<p>On this address progress stays in this browser. Use the online version to sync automatically,
    or move progress with a backup code below.</p>`;
}

/** Re-renders only the sync panel (status changes arrive at any time). */
export function renderSyncPanel() {
  const panel = $('#sync-panel');
  if (panel) panel.innerHTML = syncPanelContent();
}

function renderSync() {
  return `
    <section class="dashboard-card">
      <h3>Geräte synchronisieren</h3>
      <div id="sync-panel">${syncPanelContent()}</div>
    </section>`;
}

function renderBackup() {
  return `
    <details class="backup">
      <summary>Backup-Code: Fortschritt sichern oder manuell übertragen</summary>
      <p class="muted">The code contains your whole progress. Pasting it adds it to the progress in this browser.</p>
      <div class="row">
        <button class="button button-outline button-small" data-action="backup-export">Code anzeigen und kopieren</button>
      </div>
      <textarea id="backup-code" rows="3" spellcheck="false" placeholder="Hier den Code einfügen …"></textarea>
      <div class="row">
        <button class="button button-ink button-small" data-action="backup-import">Code laden</button>
      </div>
    </details>`;
}

export function renderProgressDashboard() {
  keyRevealed = false;
  return `
    <section class="band">
      <div class="container">
        <div class="section-header">
          <div><h2>Mein Fortschritt</h2><span class="muted">A step counts once you reach its mastery score</span></div>
        </div>
        ${renderStats()}
        <div class="dashboard-grid">
          ${renderNext()}
          ${renderReview()}
        </div>
        <div class="dashboard-grid">
          <section class="dashboard-card"><h3>Linien</h3>${renderLevels()}</section>
          <section class="dashboard-card"><h3>Grammatik-Stränge (gemeisterte Stationen)</h3>${renderStrands()}</section>
        </div>
        <section class="dashboard-card"><h3>Noch nicht bestanden</h3>${renderWeakSpots()}</section>
        ${renderSync()}
        ${renderBackup()}
      </div>
    </section>`;
}

/* ---------- actions ---------- */

async function revealSyncKey() {
  const key = getSyncKey();
  if (!key) return;
  keyRevealed = true;
  renderSyncPanel();
  try {
    await navigator.clipboard.writeText(key);
    showToast('Sync-Schlüssel kopiert ✓');
  } catch {
    // Clipboard not allowed: the key is visible to copy by hand.
  }
}

let grammarReview = [];

function renderGrammarReview() {
  return `
    <div class="grammar-review">
      ${umlautKeyboard()}
      ${list(grammarReview, (item, index) => {
        const session = getSession(item.sessionId);
        const input = `<input type="text" data-review-gap="${index}" autocomplete="off" autocapitalize="off"
                              spellcheck="false" aria-label="Lücke ${index + 1}">`;
        return `
          <div class="exercise">
            <div class="hint">${LEVELS[session.level].name} · ${session.number} ${escapeHtml(session.grammarTopic)}</div>
            <div class="exercise-sentence">${escapeHtml(item.exercise.sentence).replace('___', input)}</div>
            ${item.exercise.hint ? `<div class="hint">Tipp: ${escapeHtml(item.exercise.hint)}</div>` : ''}
            <div class="feedback" id="review-gap-feedback-${index}"></div>
          </div>`;
      })}
      <div class="row" id="review-grammar-done">
        <button class="button button-ink" data-action="review-grammar-check">Prüfen</button>
      </div>
    </div>`;
}

function renderReviewArea() {
  const area = $('#review-area');
  if (area) area.innerHTML = renderDeck();
}

registerActions({
  'review-start'() {
    const entries = dueReviewItems('word').map(findVocabularyEntry).filter(Boolean).slice(0, MAX_REVIEW_CARDS);
    if (entries.length === 0) return;
    createDeck(entries, {
      onChange: renderReviewArea,
      onAnswer: (entry, known) => recordReview(entry.word, known),
      onFinish: () => {
        clearDeck();
        showToast('Wiederholung fertig ✓');
        navigate('fortschritt');
      },
    });
    renderReviewArea();
  },

  'review-grammar-start'() {
    grammarReview = dueReviewItems('grammar').map(findGrammarExercise).filter(Boolean).slice(0, MAX_REVIEW_CARDS);
    if (grammarReview.length === 0) return;
    $('#review-area').innerHTML = renderGrammarReview();
  },

  'review-grammar-check'() {
    let correct = 0;
    for (const input of document.querySelectorAll('[data-review-gap]')) {
      const item = grammarReview[Number(input.dataset.reviewGap)];
      const known = isAcceptedAnswer(input.value, item.exercise.answers);
      recordReview(item.key, known);
      input.classList.toggle('is-correct', known);
      input.classList.toggle('is-wrong', !known);
      input.disabled = true;
      $(`#review-gap-feedback-${input.dataset.reviewGap}`).innerHTML = known
        ? '<span class="text-correct">Richtig ✓ – kommt in die nächste Box</span>'
        : `<span class="text-wrong">Richtig ist: ${escapeHtml(item.exercise.answers[0])} – zurück in Box 1</span>`;
      if (known) correct += 1;
    }
    $('#review-grammar-done').innerHTML = `
      <span class="counter">${correct} / ${grammarReview.length} richtig</span>
      <button class="button button-outline" data-action="review-grammar-close">Fertig</button>`;
    grammarReview = [];
  },

  'review-grammar-close'() {
    navigate('fortschritt');
  },

  async 'sync-create'() {
    await useSyncKey(generateSyncKey());
    showToast('Sync aktiviert ✓ Notiere den Schlüssel für deine anderen Geräte.');
    renderSyncPanel();
    revealSyncKey();
  },

  async 'sync-connect'() {
    const ok = await useSyncKey($('#sync-key-input').value);
    showToast(ok ? 'Verbunden ✓ Dein Fortschritt wird zusammengeführt.' : 'Ungültiger Schlüssel. Format: XXXXXX-XXXXXX-XXXXXX-XXXXXX');
    renderSyncPanel();
  },

  'sync-key-show': revealSyncKey,

  async 'sync-disconnect'() {
    keyRevealed = false;
    await forgetSyncKey();
    showToast('Dieses Gerät ist getrennt. Dein Fortschritt bleibt hier und in der Cloud.');
    renderSyncPanel();
  },

  async 'backup-export'() {
    const field = $('#backup-code');
    field.value = exportProgress();
    field.select();
    try {
      await navigator.clipboard.writeText(field.value);
      showToast('Code kopiert ✓');
    } catch {
      showToast('Code markiert – bitte manuell kopieren');
    }
  },

  'backup-import'() {
    const code = $('#backup-code').value;
    if (!code.trim()) {
      showToast('Bitte zuerst einen Code einfügen');
      return;
    }
    if (importProgress(code)) {
      showToast('Fortschritt geladen ✓');
      navigate('fortschritt');
    } else {
      showToast('Der Code ist ungültig.');
    }
  },
});

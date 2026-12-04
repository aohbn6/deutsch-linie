/**
 * "Mein Fortschritt": overall progress, recommended next session, study streak,
 * spaced-repetition review, mastery per grammar strand, weak spots and backup.
 */
import { LEVELS, LEVEL_ORDER, MASTERY, STEPS } from '../config.js';
import { SESSIONS, getSession, getSessionsByLevel } from '../../data/index.js';
import { STRANDS, prerequisitesOf } from '../../data/curriculum.js';
import { registerActions } from '../core/actions.js';
import { navigate } from '../core/router.js';
import {
  activeDayCount, allQuizScores, bestScore, completedStepCount, currentStreak, dueReviewItems,
  exportProgress, importProgress, isSessionCompleted, isStepCompleted, recentActivity, recordReview,
  reviewBoxCounts,
} from '../services/progress.js';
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
  return getSession(item.sessionId)?.vocabulary.find((entry) => entry.word === item.word) ?? null;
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
  const next = recommendedSession();
  if (!next) {
    return `<div class="next-card"><h3>Alle 48 Stationen gemeistert</h3>
      <p>Zeit für die B1-Prüfung. Wiederhole schwache Wörter unten.</p></div>`;
  }
  const level = LEVELS[next.level];
  const missing = prerequisitesOf(next.id).filter((id) => !isSessionCompleted(id)).map(getSession);
  const openSteps = STEPS.filter((step) => !isStepCompleted(next.id, step.id)).map((step) => step.label);

  return `
    <div class="next-card" style="--line-color:${level.color}">
      <div class="hint">Empfohlen als Nächstes</div>
      <h3>${level.name} · ${next.number} ${escapeHtml(next.title)}</h3>
      <p>${escapeHtml(next.grammarTopic)} · offen: ${openSteps.join(', ')}</p>
      ${missing.length ? `<p class="hint">Tipp: Diese Station baut auf
        ${list(missing, (s) => `<a href="#${s.id}">${LEVELS[s.level].name} · ${s.number} ${escapeHtml(s.title)}</a>`)} auf.</p>` : ''}
      <a class="button button-ink" href="#${next.id}">Station öffnen ›</a>
    </div>`;
}

function renderReview() {
  const due = dueReviewItems();
  const boxes = reviewBoxCounts();
  const total = boxes.reduce((a, b) => a + b, 0);
  return `
    <div class="review-card">
      <h3>Wiederholung</h3>
      <p>${due.length ? `<b>${due.length}</b> Wörter sind heute fällig.` : 'Heute ist nichts fällig.'}
         ${total ? `${total} Wörter in deinen Lernboxen.` : 'Nicht gewusste Wörter aus Karteikarten, Quiz und Spielen landen hier.'}</p>
      <div class="boxes" aria-label="Lernboxen">
        ${list(boxes, (count, index) => `<div><b>${count}</b><span>Box ${index + 1}</span></div>`)}
      </div>
      <button class="button button-gold" data-action="review-start" ${due.length ? '' : 'disabled'}>Jetzt wiederholen</button>
      <div id="review-area"></div>
    </div>`;
}

function renderLevels() {
  return list(LEVEL_ORDER, (levelId) => {
    const level = LEVELS[levelId];
    const percent = percentOfSteps(getSessionsByLevel(levelId));
    return `
      <a class="progress-row" href="#${levelId}" style="--line-color:${level.color}">
        <span>${level.name} · ${level.title}</span>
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

function renderReviewArea() {
  const area = $('#review-area');
  if (area) area.innerHTML = renderDeck();
}

registerActions({
  'review-start'() {
    const entries = dueReviewItems().map(findVocabularyEntry).filter(Boolean).slice(0, MAX_REVIEW_CARDS);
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

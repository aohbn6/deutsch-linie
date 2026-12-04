/**
 * Home page: route map of all levels, level cards and how a session works.
 */
import { LEVELS, LEVEL_ORDER, MAIN_LEVELS, STEPS } from '../config.js';
import { SESSIONS, getSessionsByLevel } from '../../data/index.js';
import { completedStepCount, dueReviewItems, isSessionCompleted } from '../services/progress.js';
import { escapeHtml, list } from '../utils/dom.js';

function levelProgressPercent(levelId) {
  const sessions = getSessionsByLevel(levelId);
  if (sessions.length === 0) return 0;
  const done = sessions.reduce((sum, session) => sum + completedStepCount(session.id), 0);
  return Math.round((done / (sessions.length * STEPS.length)) * 100);
}

function stationClass(sessionId) {
  const done = completedStepCount(sessionId);
  if (done === STEPS.length) return 'is-complete';
  return done > 0 ? 'is-started' : '';
}

export function renderRouteMap() {
  return list(LEVEL_ORDER, (levelId) => {
    const level = LEVELS[levelId];
    const stations = list(getSessionsByLevel(levelId), (session) => `
      <a class="station ${stationClass(session.id)}" href="#${session.id}"
         title="${escapeHtml(`${level.name} · ${session.number}. ${session.title}`)}"
         aria-label="${escapeHtml(session.title)}"></a>`);
    return `
      <div class="line" style="--line-color:${level.color}">
        <a class="line-badge" href="#${levelId}">${level.name}</a>
        <div class="track">${stations}</div>
      </div>`;
  });
}

function renderHero() {
  const totalSteps = SESSIONS.length * STEPS.length;
  const doneSteps = SESSIONS.reduce((sum, session) => sum + completedStepCount(session.id), 0);
  const next = SESSIONS.find((session) => MAIN_LEVELS.includes(session.level) && !isSessionCompleted(session.id));
  const dueCount = dueReviewItems().length;

  const continueButton = next
    ? `<a class="button button-gold" href="#${next.id}">
         ${doneSteps ? 'Weiter' : 'Starten'}: ${LEVELS[next.level].name} · ${next.number}. ${escapeHtml(next.title)}
       </a>`
    : '<a class="button button-gold" href="#fortschritt">Alle Stationen gemeistert</a>';

  return `
    <section class="band">
      <div class="container hero">
        <div>
          <h1>Deine Linie von A2 nach B1</h1>
          <p class="lead">
            ${SESSIONS.length} interaktive Stationen: vier Linien von A2.1 bis B1.2 und die Linie Beruf für Bewerbung und Arbeitsalltag. Jede Station hat neun Halte:
            Wortschatz, Hören, Lesen, Grammatik, Dialog, Sprechen, Schreiben, drei Quizze und Spiele.
            Jede Linie endet mit einem Modultest.
          </p>
          <div class="row">
            ${continueButton}
            <a class="button button-ghost" href="#fortschritt">
              Mein Fortschritt${dueCount ? ` · ${dueCount} Karten fällig` : ''}
            </a>
          </div>
          <div class="overall-progress">
            <b>${Math.round((doneSteps / totalSteps) * 100)}%</b> geschafft · ${doneSteps} von ${totalSteps} Halten
          </div>
        </div>
        <div class="route-map">
          <h3>Liniennetz — tap a station to open it</h3>
          ${renderRouteMap()}
          <div class="legend">
            <span>offen</span><span class="legend-started">begonnen</span><span class="legend-complete">geschafft</span>
          </div>
        </div>
      </div>
    </section>`;
}

function renderLevelCards() {
  const cards = list(LEVEL_ORDER, (levelId) => {
    const level = LEVELS[levelId];
    const percent = levelProgressPercent(levelId);
    return `
      <article class="level-card" style="--line-color:${level.color}">
        <div class="level-card-meta">${level.name} · GER ${level.cefrBand} · ${getSessionsByLevel(levelId).length} Stationen</div>
        <h3>${level.title}</h3>
        <p>${level.description}</p>
        <ul>${list(level.canDo, (item) => `<li>${item}</li>`)}</ul>
        <div class="bar"><i style="width:${percent}%"></i></div>
        <div class="row row-between">
          <span class="level-card-meta">${percent}% geschafft</span>
          <a class="button button-ink button-small" href="#${levelId}">Linie öffnen</a>
        </div>
      </article>`;
  });

  return `
    <section class="band no-padding-top">
      <div class="container">
        <div class="section-header">
          <h2>${LEVEL_ORDER.length} Linien</h2>
          <span class="muted">Each line ≈ 12 sessions of about 60 minutes</span>
        </div>
        <div class="level-grid">${cards}</div>
      </div>
    </section>`;
}

function renderHowItWorks() {
  const items = list(STEPS, (step, index) => `
    <div><b>${index + 1} ${step.label}</b><em>${step.phase}</em><span>${step.summary}</span></div>`);
  return `
    <section class="band no-padding-top">
      <div class="container">
        <div class="section-header">
          <h2>So funktioniert eine Station</h2>
          <a class="muted" href="#lehrplan">Lehrplan und Progression ›</a>
        </div>
        <div class="how-it-works">${items}</div>
      </div>
    </section>`;
}

export function renderHome() {
  return renderHero() + renderLevelCards() + renderHowItWorks();
}

/**
 * Curriculum page: level outcomes, the teaching cycle of a session and the
 * grammar strands that show how each area is introduced and extended.
 */
import { LEVELS, LEVEL_ORDER, STEPS } from '../config.js';
import { getSession, getSessionsByLevel } from '../../data/index.js';
import { STRANDS } from '../../data/curriculum.js';
import { escapeHtml, list } from '../utils/dom.js';

function renderLevels() {
  return list(LEVEL_ORDER, (levelId) => {
    const level = LEVELS[levelId];
    const sessions = getSessionsByLevel(levelId);
    return `
      <section class="curriculum-level" style="--line-color:${level.color}">
        <h3>${level.name} · ${level.title}</h3>
        <p class="muted">GER ${level.cefrBand} · ${sessions.length} Stationen</p>
        <ul>${list(level.canDo, (goal) => `<li>${goal}</li>`)}</ul>
      </section>`;
  });
}

function renderCycle() {
  return `
    <ol class="cycle">
      ${list(STEPS, (step) => `<li><b>${step.label}</b><span>${step.phase}</span></li>`)}
    </ol>`;
}

function renderStrand(strand) {
  const chips = list(strand.sessions, (id) => {
    const session = getSession(id);
    const level = LEVELS[session.level];
    const receptive = session.grammarFocus === 'receptive';
    return `
      <a class="strand-step ${receptive ? 'is-receptive' : ''}" href="#${id}" style="--line-color:${level.color}">
        <span>${level.name} · ${session.number}</span>
        ${escapeHtml(session.grammarTopic)}
      </a>`;
  });
  return `
    <section class="strand">
      <h3>${escapeHtml(strand.title)}</h3>
      <div class="strand-steps">${chips}</div>
    </section>`;
}

export function renderCurriculum() {
  return `
    <section class="band">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Lehrplan und Progression</h2>
            <span class="muted">How the four levels build on each other</span>
          </div>
        </div>

        <h3>Niveaustufen</h3>
        <div class="curriculum-levels">${renderLevels()}</div>

        <h3>Aufbau jeder Station</h3>
        <p class="muted">Input before output: words are pre-taught, the text presents grammar in context,
          then form, guided practice, free production, assessment and review.</p>
        ${renderCycle()}

        <h3>Grammatik-Stränge</h3>
        <p class="muted">Each area is introduced, then revisited and extended (spiral progression).
          Dashed steps are B2 previews for recognition only.</p>
        <div class="strands">${list(STRANDS, renderStrand)}</div>
      </div>
    </section>`;
}

/**
 * Grammar index: every grammar topic, grouped by level, linking to its lesson.
 */
import { LEVELS, LEVEL_ORDER } from '../config.js';
import { getSessionsByLevel } from '../../data/index.js';
import { escapeHtml, list } from '../utils/dom.js';

export function renderGrammarIndex() {
  const columns = list(LEVEL_ORDER, (levelId) => {
    const level = LEVELS[levelId];
    const topics = list(getSessionsByLevel(levelId), (session) => `
      <a href="#${session.id}" data-action="open-grammar" data-session="${session.id}" data-prevent-default>
        <span>${session.number}</span>
        <div><b>${escapeHtml(session.grammarTopic)}</b><div class="hint">${escapeHtml(session.title)}</div></div>
      </a>`);
    return `<section style="--line-color:${level.color}"><h3>${level.name} · ${level.title}</h3>${topics}</section>`;
  });

  return `
    <section class="band">
      <div class="container">
        <div class="section-header">
          <h2>Grammatik-Übersicht</h2>
          <span class="muted">Every grammar topic, line by line</span>
        </div>
        <div class="grammar-index">${columns}</div>
      </div>
    </section>`;
}

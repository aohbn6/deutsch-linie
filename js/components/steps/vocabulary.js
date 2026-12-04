/**
 * Step 1 – Wortschatz: word list with audio, or flashcards.
 */
import { registerActions } from '../../core/actions.js';
import { sessionContext, markStepDone, renderPanel } from '../../core/session-context.js';
import { speak, stopSpeaking } from '../../services/speech.js';
import { escapeHtml, list, showToast } from '../../utils/dom.js';
import { genderOf, withoutArticle } from '../../utils/german.js';
import { createDeck, getActiveDeck, renderDeck } from '../flashcards.js';
import { speakButton } from '../shared.js';

function renderWord(entry) {
  const gender = genderOf(entry);
  if (!gender || gender === 'plural') return escapeHtml(entry.word);
  return `<span class="article-${gender}">${gender}</span> ${escapeHtml(withoutArticle(entry.word))}`;
}

export function renderWordCard(entry) {
  return `
    <article class="word-card gender-${genderOf(entry) || 'none'}">
      <div>
        <div class="word-card-word">${renderWord(entry)}</div>
        <div class="word-card-forms">${escapeHtml(entry.forms)}</div>
      </div>
      ${speakButton(entry.word)}
      <div class="word-card-english">${escapeHtml(entry.english)}</div>
      <div class="word-card-example">
        ${escapeHtml(entry.example)} ${speakButton(entry.example, { className: 'speak-button speak-button-small' })}
      </div>
    </article>`;
}

const GENDER_KEY = `
  <div class="gender-key">
    <span class="article-der">der</span><span class="article-die">die</span>
    <span class="article-das">das</span><span class="article-plural">Plural</span>
  </div>`;

function modeSwitch(mode) {
  const option = (id, label) =>
    `<button data-action="set-mode" data-mode="${id}" class="${mode === id ? 'is-active' : ''}">${label}</button>`;
  return `<div class="segmented">${option('list', 'Liste')}${option('flashcards', 'Karteikarten')}</div>`;
}

export function render(session, mode = 'list') {
  const header = `
    <div class="row row-between">
      <h2 class="no-margin">Wortschatz · ${escapeHtml(session.theme)}</h2>
      ${modeSwitch(mode)}
    </div>
    ${GENDER_KEY}`;

  if (mode === 'flashcards') {
    const deck = getActiveDeck();
    if (!deck || deck.source !== session.vocabulary) {
      createDeck(session.vocabulary, { onChange: renderPanel, onFinish: () => markStepDone('vocabulary') });
    }
    return header + renderDeck();
  }

  return `${header}
    <div class="word-grid">${list(session.vocabulary, renderWordCard)}</div>
    <div class="row">
      <button class="button button-outline" data-action="vocabulary-speak-all">Alle Wörter anhören</button>
      <button class="button button-ink" data-action="vocabulary-done">Wörter gelernt ✓</button>
    </div>`;
}

registerActions({
  'vocabulary-speak-all'() {
    stopSpeaking();
    for (const entry of sessionContext.session.vocabulary) speak(entry.word, { queue: true });
  },
  'vocabulary-done'() {
    markStepDone('vocabulary');
    showToast('Wortschatz erledigt ✓');
  },
});

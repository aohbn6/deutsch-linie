/**
 * Vocabulary trainer: every word of the course, searchable and filterable,
 * with flashcard practice of the current selection.
 */
import { LEVELS, LEVEL_ORDER } from '../config.js';
import { SESSIONS } from '../../data/index.js';
import { registerActions, registerInputActions } from '../core/actions.js';
import { createDeck, clearDeck, renderDeck } from '../components/flashcards.js';
import { speakButton } from '../components/shared.js';
import { $, escapeHtml, list } from '../utils/dom.js';
import { genderOf, normalizeAnswer } from '../utils/german.js';
import { pickRandom } from '../utils/random.js';

const MAX_RESULTS = 300;
const MAX_FLASHCARDS = 30;

const ALL_WORDS = SESSIONS.flatMap((session) => session.vocabulary.map((entry) => ({ entry, session })));

const filters = { level: 'all', gender: 'all', search: '' };

function matchesFilters({ entry, session }) {
  const gender = genderOf(entry);
  if (filters.level !== 'all' && session.level !== filters.level) return false;
  if (filters.gender === 'other' && gender) return false;
  if (!['all', 'other'].includes(filters.gender) && gender !== filters.gender) return false;
  if (filters.search && !normalizeAnswer(`${entry.word} ${entry.english}`).includes(normalizeAnswer(filters.search))) {
    return false;
  }
  return true;
}

const filteredWords = () => ALL_WORDS.filter(matchesFilters);

function renderResults() {
  const words = filteredWords();
  $('#bank-count').textContent = `${words.length} Treffer${words.length > MAX_RESULTS ? ` · showing first ${MAX_RESULTS}` : ''}`;
  $('#bank-list').innerHTML = list(words.slice(0, MAX_RESULTS), ({ entry, session }) => `
    <div class="bank-row gender-${genderOf(entry) || 'none'}">
      <b>${escapeHtml(entry.word)}</b>
      <span class="bank-english">${escapeHtml(entry.english)}</span>
      <a class="bank-level" href="#${session.id}" style="background:${LEVELS[session.level].color}">
        ${LEVELS[session.level].name}·${session.number}
      </a>
      ${speakButton(entry.word)}
    </div>`);
}

function renderFlashcardArea() {
  $('#bank-flashcards').innerHTML = `
    ${renderDeck()}
    <div class="center"><button class="button button-outline button-small" data-action="bank-close-flashcards">Schließen</button></div>`;
}

export function renderVocabularyBank() {
  const option = (value, label, selected) => `<option value="${value}" ${selected ? 'selected' : ''}>${label}</option>`;
  const levelOptions = option('all', 'Alle Linien', filters.level === 'all')
    + list(LEVEL_ORDER, (id) => option(id, LEVELS[id].name, filters.level === id));
  const genderOptions = [
    ['all', 'Alle Wörter'], ['der', 'der'], ['die', 'die'], ['das', 'das'], ['plural', 'Plural'], ['other', 'Verben & andere'],
  ].map(([value, label]) => option(value, label, filters.gender === value)).join('');

  return `
    <section class="band">
      <div class="container">
        <div class="section-header">
          <div><h2>Wortschatz-Trainer</h2><span class="muted">${ALL_WORDS.length} Wörter aus allen Stationen</span></div>
        </div>
        <div class="panel no-margin-top">
          <div class="bank-filters">
            <input type="text" id="bank-search" data-input-action="bank-search" placeholder="Suchen: Deutsch oder Englisch …"
                   aria-label="Suchen" value="${escapeHtml(filters.search)}">
            <select data-input-action="bank-level" aria-label="Linie">${levelOptions}</select>
            <select data-input-action="bank-gender" aria-label="Wortart">${genderOptions}</select>
            <button class="button button-ink" data-action="bank-start-flashcards">Karteikarten (max. ${MAX_FLASHCARDS})</button>
          </div>
          <div id="bank-flashcards"></div>
          <div class="counter" id="bank-count"></div>
          <div class="bank-list" id="bank-list"></div>
        </div>
      </div>
    </section>`;
}

export const mountVocabularyBank = renderResults;

registerInputActions({
  'bank-search'(input) { filters.search = input.value; renderResults(); },
  'bank-level'(select) { filters.level = select.value; renderResults(); },
  'bank-gender'(select) { filters.gender = select.value; renderResults(); },
});

registerActions({
  'bank-start-flashcards'() {
    const entries = filteredWords().map(({ entry }) => entry);
    if (entries.length === 0) return;
    createDeck(pickRandom(entries, MAX_FLASHCARDS), { onChange: renderFlashcardArea });
    renderFlashcardArea();
  },
  'bank-close-flashcards'() {
    clearDeck();
    $('#bank-flashcards').innerHTML = '';
  },
});

/**
 * Vocabulary trainer: every word of the course plus the learner's own words,
 * searchable and filterable, with flashcard practice and Anki export of the selection.
 */
import { LEVELS, LEVEL_ORDER } from '../config.js';
import { SESSIONS } from '../../data/index.js';
import { registerActions, registerInputActions } from '../core/actions.js';
import { createDeck, clearDeck, renderDeck } from '../components/flashcards.js';
import { speakButton } from '../components/shared.js';
import { renderPracticeTabs } from '../components/practice-tabs.js';
import { $, escapeHtml, list, showToast } from '../utils/dom.js';
import { addCustomWord, deleteCustomWord, getCustomWords } from '../services/progress.js';
import { buildAnkiFile } from '../services/anki-export.js';
import { genderOf, normalizeAnswer } from '../utils/german.js';
import { pickRandom } from '../utils/random.js';

const MAX_RESULTS = 300;
const MAX_FLASHCARDS = 30;

const COURSE_WORDS = SESSIONS.flatMap((session) => session.vocabulary.map((entry) => ({ entry, session })));

/** Course words plus own words (own words have no session). */
const allWords = () => [
  ...getCustomWords().map((entry) => ({ entry, session: null })),
  ...COURSE_WORDS,
];

const filters = { level: 'all', gender: 'all', search: '' };

function matchesFilters({ entry, session }) {
  const gender = genderOf(entry);
  if (filters.level === 'own' && session) return false;
  if (!['all', 'own'].includes(filters.level) && session?.level !== filters.level) return false;
  if (filters.gender === 'other' && gender) return false;
  if (!['all', 'other'].includes(filters.gender) && gender !== filters.gender) return false;
  if (filters.search && !normalizeAnswer(`${entry.word} ${entry.english}`).includes(normalizeAnswer(filters.search))) {
    return false;
  }
  return true;
}

const filteredWords = () => allWords().filter(matchesFilters);

function renderResults() {
  const words = filteredWords();
  $('#bank-count').textContent = `${words.length} Treffer${words.length > MAX_RESULTS ? ` · showing first ${MAX_RESULTS}` : ''}`;
  $('#bank-list').innerHTML = list(words.slice(0, MAX_RESULTS), ({ entry, session }) => `
    <div class="bank-row gender-${genderOf(entry) || 'none'}">
      <b>${escapeHtml(entry.word)}</b>
      <span class="bank-english">${escapeHtml(entry.english)}</span>
      ${session
        ? `<a class="bank-level" href="#${session.id}" style="background:${LEVELS[session.level].color}">
             ${LEVELS[session.level].name}·${session.number}</a>`
        : `<button class="bank-level bank-own" data-action="bank-delete-own" data-id="${entry.id}"
                   title="Eigenes Wort löschen">Eigen ✕</button>`}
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
    + list(LEVEL_ORDER, (id) => option(id, LEVELS[id].name, filters.level === id))
    + option('own', 'Meine Wörter', filters.level === 'own');
  const genderOptions = [
    ['all', 'Alle Wörter'], ['der', 'der'], ['die', 'die'], ['das', 'das'], ['plural', 'Plural'], ['other', 'Verben & andere'],
  ].map(([value, label]) => option(value, label, filters.gender === value)).join('');

  return `
    <section class="band">
      <div class="container">
        ${renderPracticeTabs('wortschatz')}
        <div class="section-header">
          <div><h2>Wortschatz-Trainer</h2><span class="muted">${COURSE_WORDS.length} Wörter aus allen Stationen · ${getCustomWords().length} eigene</span></div>
        </div>
        <div class="panel no-margin-top">
          <div class="bank-filters">
            <input type="text" id="bank-search" data-input-action="bank-search" placeholder="Suchen: Deutsch oder Englisch …"
                   aria-label="Suchen" value="${escapeHtml(filters.search)}">
            <select data-input-action="bank-level" aria-label="Linie">${levelOptions}</select>
            <select data-input-action="bank-gender" aria-label="Wortart">${genderOptions}</select>
            <button class="button button-ink" data-action="bank-start-flashcards">Karteikarten (max. ${MAX_FLASHCARDS})</button>
            <button class="button button-outline" data-action="bank-export-anki">Anki-Export</button>
          </div>
          <details class="own-word">
            <summary>+ Eigenes Wort hinzufügen</summary>
            <p class="hint">Words from work, the U-Bahn or the news. They join your review cards and the Anki export.</p>
            <div class="manual-mistake">
              <input type="text" id="own-word" placeholder="Wort mit Artikel, z. B. die Schraube" aria-label="Wort">
              <input type="text" id="own-forms" placeholder="Formen, z. B. die Schrauben" aria-label="Formen">
              <input type="text" id="own-english" placeholder="English, z. B. screw" aria-label="Englisch">
              <input type="text" id="own-example" placeholder="Beispielsatz (optional)" aria-label="Beispiel">
              <button class="button button-ink button-small" data-action="bank-add-own">Speichern</button>
            </div>
          </details>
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

function download(filename, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

registerActions({
  'bank-add-own'() {
    const value = (id) => $(id).value.trim();
    if (!value('#own-word') || !value('#own-english')) {
      showToast('Bitte Wort und Englisch ausfüllen.');
      return;
    }
    addCustomWord({ word: value('#own-word'), forms: value('#own-forms'), english: value('#own-english'), example: value('#own-example') });
    showToast('Gespeichert ✓ Das Wort ist jetzt in deiner Wiederholung.');
    for (const id of ['#own-word', '#own-forms', '#own-english', '#own-example']) $(id).value = '';
    renderResults();
  },
  'bank-delete-own'(button) {
    deleteCustomWord(button.dataset.id);
    renderResults();
  },
  'bank-export-anki'() {
    const words = filteredWords();
    if (words.length === 0) return;
    download('deutsch-linie-anki.txt', buildAnkiFile(words.map(({ entry, session }) => ({
      entry, tag: session ? LEVELS[session.level].name.replace('.', '_') : 'eigen',
    }))));
    showToast(`${words.length} Karten exportiert – in Anki: Datei › Importieren`);
  },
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

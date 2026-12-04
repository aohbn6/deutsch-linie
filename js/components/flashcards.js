/**
 * Flashcard deck: English on the front, German on the back.
 * Used by the Wortschatz step and by the vocabulary trainer page.
 */
import { registerActions } from '../core/actions.js';
import { speak } from '../services/speech.js';
import { escapeHtml } from '../utils/dom.js';
import { genderOf } from '../utils/german.js';
import { shuffle } from '../utils/random.js';
import { speakButton } from './shared.js';

/** The deck currently on screen. Only one deck is shown at a time. */
let activeDeck = null;

/**
 * @param {Array} entries vocabulary entries
 * @param {object} options
 * @param {Function} options.onChange called whenever the deck must be redrawn
 * @param {Function} [options.onFinish] called with the first-try score (percent) after the last card
 * @param {Function} [options.onAnswer] called with (entry, known) after every card
 */
export function createDeck(entries, { onChange, onFinish = () => {}, onAnswer = () => {} }) {
  activeDeck = {
    source: entries,
    cards: shuffle(entries),
    index: 0,
    flipped: false,
    knownFirstTry: 0,
    toRepeat: [],
    onChange,
    onFinish,
    onAnswer,
  };
  return activeDeck;
}

export const getActiveDeck = () => activeDeck;

export function clearDeck() {
  activeDeck = null;
}

function renderSummary(deck) {
  const repeatButton = deck.toRepeat.length
    ? '<button class="button button-ink" data-action="flashcards-repeat">Nur die schweren üben</button>'
    : '';
  return `
    <div class="flashcards center">
      <div class="score">${deck.knownFirstTry}/${deck.cards.length}</div>
      <p>Gewusst beim ersten Versuch.${deck.toRepeat.length ? ` ${deck.toRepeat.length} Wörter zum Wiederholen.` : ''}</p>
      <div class="row row-center">
        ${repeatButton}
        <button class="button button-outline" data-action="flashcards-restart">Neu mischen</button>
      </div>
    </div>`;
}

function renderCard(entry, flipped) {
  const face = flipped
    ? `<div>
         <div class="flashcard-word">${escapeHtml(entry.word)}</div>
         <small>${escapeHtml(entry.forms)}</small>
         <p>${escapeHtml(entry.english)}</p>
         <small><i>${escapeHtml(entry.example)}</i></small>
       </div>`
    : `<div>
         <div class="flashcard-word">${escapeHtml(entry.english)}</div>
         <small>Wie heißt das auf Deutsch?</small>
       </div>`;
  return `
    <div class="flashcard gender-${genderOf(entry) || 'none'}" data-action="flashcards-flip"
         role="button" tabindex="0" aria-label="Karte umdrehen">${face}</div>`;
}

export function renderDeck(deck = activeDeck) {
  if (!deck) return '';
  if (deck.index >= deck.cards.length) return renderSummary(deck);

  const entry = deck.cards[deck.index];
  return `
    <div class="flashcards">
      <div class="counter">Karte ${deck.index + 1} / ${deck.cards.length} · tap the card to flip</div>
      ${renderCard(entry, deck.flipped)}
      <div class="row row-center">
        ${speakButton(entry.word)}
        <button class="button button-outline" data-action="flashcards-again">Nochmal</button>
        <button class="button button-ink" data-action="flashcards-known">Weiß ich ✓</button>
      </div>
    </div>`;
}

function advance(deck, known) {
  const entry = deck.cards[deck.index];
  if (known) deck.knownFirstTry += 1;
  else deck.toRepeat.push(entry);
  deck.onAnswer(entry, known);
  deck.index += 1;
  deck.flipped = false;
  if (deck.index >= deck.cards.length) deck.onFinish((deck.knownFirstTry / deck.cards.length) * 100);
  deck.onChange();
}

function flip() {
  const deck = activeDeck;
  if (!deck || deck.index >= deck.cards.length) return;
  deck.flipped = !deck.flipped;
  if (deck.flipped) speak(deck.cards[deck.index].word);
  deck.onChange();
}

registerActions({
  'flashcards-flip': flip,
  'flashcards-known': () => activeDeck && advance(activeDeck, true),
  'flashcards-again': () => activeDeck && advance(activeDeck, false),
  'flashcards-repeat'() {
    const { toRepeat, onChange, onAnswer } = activeDeck;
    createDeck(toRepeat, { onChange, onAnswer });
    onChange();
  },
  'flashcards-restart'() {
    const { source, onChange, onFinish, onAnswer } = activeDeck;
    createDeck(source, { onChange, onFinish, onAnswer });
    onChange();
  },
});

document.addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.flashcard')) {
    event.preventDefault();
    flip();
  }
});

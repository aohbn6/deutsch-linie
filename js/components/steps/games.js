/**
 * Step 7 – Spiele: five games generated from the session content.
 *   memory    – match German and English cards
 *   articles  – choose der / die / das
 *   scramble  – rebuild a word from its letters
 *   sentence  – rebuild a sentence from its words
 *   dictation – hear a word, type it
 */
import { registerActions } from '../../core/actions.js';
import { sessionContext, reviewLater, submitStepResult } from '../../core/session-context.js';
import { speak } from '../../services/speech.js';
import { $, escapeHtml, list } from '../../utils/dom.js';
import { genderOf, isAcceptedAnswer, isNoun, removeGapMarkers, withoutArticle } from '../../utils/german.js';
import { pickRandom, shuffle } from '../../utils/random.js';
import { speakButton, umlautKeyboard } from '../shared.js';

export const GAMES = [
  { id: 'memory', title: 'Memory', summary: 'Match German and English' },
  { id: 'articles', title: 'Der · Die · Das', summary: 'Sort nouns by article — fast' },
  { id: 'scramble', title: 'Buchstabensalat', summary: 'Unscramble the word' },
  { id: 'sentence', title: 'Satzbau', summary: 'Build sentences in the right order' },
  { id: 'dictation', title: 'Hör & Schreib', summary: 'Hear a word, type it' },
];

const MEMORY_PAIRS = 6;
const FEEDBACK_DELAY_CORRECT = 900;
const FEEDBACK_DELAY_WRONG = 1800;
const MEMORY_FLIP_BACK_DELAY = 950;

/* ---------- setup ---------- */

function sentencePool(session) {
  const sentences = [
    ...session.grammar.examples.map((example) => example.german),
    ...session.dialogue.lines.map((line) => removeGapMarkers(line.german)),
  ];
  return sentences.filter((sentence) => {
    const words = sentence.split(' ').length;
    return words >= 4 && words <= 10;
  });
}

function createGame(session, gameId) {
  const game = { sessionId: session.id, gameId, round: 0, score: 0, feedback: '', finished: false };

  switch (gameId) {
    case 'memory': {
      const entries = pickRandom(session.vocabulary, MEMORY_PAIRS);
      game.cards = shuffle(entries.flatMap((entry, pair) => [{ text: entry.word, pair }, { text: entry.english, pair }]));
      game.open = [];
      game.matched = [];
      game.moves = 0;
      break;
    }
    case 'articles':
      game.items = pickRandom(session.vocabulary.filter(isNoun), 10);
      break;
    case 'scramble':
      game.items = pickRandom(
        session.vocabulary.filter((entry) => /^[^\s,()/]{1,16}$/.test(withoutArticle(entry.word))),
        6,
      );
      break;
    case 'sentence':
      game.items = pickRandom(sentencePool(session), 5);
      break;
    case 'dictation':
      game.items = pickRandom(session.vocabulary, 8);
      break;
    default:
      throw new Error(`Unknown game: ${gameId}`);
  }
  return game;
}

/** For the two building games: the target string and how its pieces are joined. */
function buildTarget(game) {
  const item = game.items[game.round];
  return game.gameId === 'sentence'
    ? { text: item, pieces: item.split(' '), joiner: ' ' }
    : { text: withoutArticle(item.word), pieces: [...withoutArticle(item.word)], joiner: '' };
}

function prepareTiles(game) {
  if (game.tiles) return;
  const { text, pieces } = buildTarget(game);
  game.tiles = shuffle(pieces.map((piece, index) => ({ piece, index })));
  if (game.tiles.map((tile) => tile.piece).join('') === text.replace(/ /g, '') && pieces.length > 2) {
    game.tiles.reverse();
  }
  game.built = [];
}

/* ---------- rendering ---------- */

function roundHeader(game) {
  return `<div class="counter center">Runde ${game.round + 1} / ${game.items.length} · Punkte ${game.score}</div>`;
}

function feedbackLine(game) {
  return `<div class="game-feedback">${game.feedback}</div>`;
}

function renderMemory(game) {
  const cards = list(game.cards, (card, index) => {
    const matched = game.matched.includes(index);
    const open = game.open.includes(index);
    const state = matched ? 'is-matched' : open ? 'is-open' : '';
    return `<button class="memory-card ${state}" data-action="memory-flip" data-card="${index}" ${matched ? 'disabled' : ''}
                    aria-label="Karte ${index + 1}">${matched || open ? escapeHtml(card.text) : ''}</button>`;
  });
  return `
    <div class="counter">Züge: ${game.moves} · Paare: ${game.matched.length / 2} / ${MEMORY_PAIRS}</div>
    <div class="memory-grid">${cards}</div>`;
}

function renderArticles(game) {
  const entry = game.items[game.round];
  const buttons = list(['der', 'die', 'das'], (article) => `
    <button class="article-button article-button-${article}" data-action="articles-answer" data-article="${article}"
            ${game.feedback ? 'disabled' : ''}>${article}</button>`);
  return `
    ${roundHeader(game)}
    <div class="game-word">${escapeHtml(withoutArticle(entry.word))}</div>
    <div class="center muted">${escapeHtml(entry.english)}</div>
    <div class="article-buttons">${buttons}</div>
    ${feedbackLine(game)}`;
}

function renderBuilder(game) {
  prepareTiles(game);
  const entry = game.items[game.round];
  const prompt = game.gameId === 'sentence'
    ? '<p class="center muted">Tap the words in the right order.</p>'
    : `<p class="center"><b>${escapeHtml(entry.english)}</b>${isNoun(entry) ? ` · Artikel: <span class="article-${genderOf(entry)}">${genderOf(entry)}</span>` : ''}</p>`;
  const built = list(game.built, (tile, position) =>
    `<button class="built-piece" data-action="builder-remove" data-position="${position}">${escapeHtml(tile.piece)}</button>`);
  const tiles = list(game.tiles, (tile, position) =>
    `<button data-action="builder-add" data-position="${position}" ${game.built.includes(tile) ? 'disabled' : ''}>${escapeHtml(tile.piece)}</button>`);

  return `
    ${roundHeader(game)}
    ${prompt}
    <div class="built-answer">${built}</div>
    <div class="tiles">${tiles}</div>
    <div class="row row-center">
      <button class="button button-outline button-small" data-action="builder-clear">Löschen</button>
      <button class="button button-outline button-small" data-action="builder-solve">Lösung</button>
      ${game.gameId === 'sentence' ? speakButton(entry) : ''}
    </div>
    ${feedbackLine(game)}`;
}

function renderDictation(game) {
  const entry = game.items[game.round];
  return `
    ${roundHeader(game)}
    <div class="center game-speak">${speakButton(entry.word, { className: 'button button-gold', label: 'Wort anhören' })} Anhören</div>
    <div class="center">
      ${umlautKeyboard()}
      <input type="text" id="dictation-input" autocomplete="off" spellcheck="false" aria-label="Wort"
             placeholder="mit Artikel bei Nomen">
      <button class="button button-ink" data-action="dictation-answer">Prüfen</button>
    </div>
    ${feedbackLine(game)}`;
}

function renderFinished(game) {
  const result = game.gameId === 'memory' ? `${game.moves} Züge` : `${game.score} / ${game.items.length}`;
  return `
    <div class="center">
      <div class="score">${result}</div>
      <p>${game.gameId === 'memory' ? 'Alle Paare gefunden!' : 'Spiel beendet.'}</p>
      <button class="button button-ink" data-action="game-restart">Nochmal spielen</button>
    </div>`;
}

const RENDERERS = {
  memory: renderMemory,
  articles: renderArticles,
  scramble: renderBuilder,
  sentence: renderBuilder,
  dictation: renderDictation,
};

let game = null;

function renderStage() {
  if (game.finished) return renderFinished(game);
  return RENDERERS[game.gameId](game);
}

function redraw() {
  $('#game-stage').innerHTML = renderStage();
}

export function render(session, mode = 'memory') {
  if (!game || game.sessionId !== session.id || game.gameId !== mode) game = createGame(session, mode);

  const picker = list(GAMES, ({ id, title, summary }) => `
    <button class="game-tile ${id === mode ? 'is-active' : ''}" data-action="set-mode" data-mode="${id}">
      <b>${title}</b><span>${summary}</span>
    </button>`);

  return `
    <h2>Spiele</h2>
    <div class="game-picker">${picker}</div>
    <div class="game-stage" id="game-stage">${renderStage()}</div>`;
}

/* ---------- game flow ---------- */

function finish() {
  game.finished = true;
  submitStepResult('games', 100, 'Spiele');
}

/** Shows feedback, then moves to the next round after a short pause. */
function completeRound(correct, feedback) {
  if (game.feedback) return; // a round is already being resolved
  const current = game;
  if (correct) current.score += 1;
  current.feedback = feedback;
  redraw();

  setTimeout(() => {
    if (game !== current || !$('#game-stage')) return;
    current.feedback = '';
    current.round += 1;
    current.tiles = null;
    if (current.round >= current.items.length) {
      finish();
    } else if (current.gameId === 'dictation') {
      speak(current.items[current.round].word);
    }
    redraw();
  }, correct ? FEEDBACK_DELAY_CORRECT : FEEDBACK_DELAY_WRONG);
}

const correctText = (text) => `<b class="text-correct">${text}</b>`;
const wrongText = (text) => `<b class="text-wrong">${text}</b>`;

function checkBuilt() {
  const { text, joiner } = buildTarget(game);
  const answer = game.built.map((tile) => tile.piece).join(joiner);
  speak(game.gameId === 'sentence' ? text : game.items[game.round].word);
  const correct = answer === text;
  completeRound(correct, correct ? correctText('Richtig!') : wrongText(`Richtig: ${escapeHtml(text)}`));
}

function checkDictation() {
  const entry = game.items[game.round];
  const typed = $('#dictation-input').value;
  const withArticle = isAcceptedAnswer(typed, [entry.word]);
  const correct = withArticle || (isNoun(entry) && isAcceptedAnswer(typed, [withoutArticle(entry.word)]));
  const reminder = correct && !withArticle ? ' (lern den Artikel mit!)' : '';
  if (!correct) reviewLater(entry);
  completeRound(
    correct,
    (correct ? correctText(`Richtig: ${escapeHtml(entry.word)}`) : wrongText(`Richtig: ${escapeHtml(entry.word)}`)) + reminder,
  );
}

registerActions({
  'game-restart'() {
    game = createGame(sessionContext.session, game.gameId);
    redraw();
  },

  'memory-flip'(button) {
    const index = Number(button.dataset.card);
    if (game.open.length >= 2 || game.open.includes(index)) return;
    game.open.push(index);

    if (game.open.length === 2) {
      game.moves += 1;
      const [first, second] = game.open;
      if (game.cards[first].pair === game.cards[second].pair) {
        game.matched.push(first, second);
        game.open = [];
        if (game.matched.length === game.cards.length) finish();
      } else {
        const current = game;
        setTimeout(() => {
          current.open = [];
          if (game === current && $('#game-stage')) redraw();
        }, MEMORY_FLIP_BACK_DELAY);
      }
    }
    redraw();
  },

  'articles-answer'(button) {
    const entry = game.items[game.round];
    const correct = button.dataset.article === genderOf(entry);
    if (!correct) reviewLater(entry);
    speak(entry.word);
    completeRound(correct, correct ? correctText(`Richtig: ${escapeHtml(entry.word)}`) : wrongText(`Falsch — ${escapeHtml(entry.word)}`));
  },

  'builder-add'(button) {
    game.built.push(game.tiles[Number(button.dataset.position)]);
    if (game.built.length === game.tiles.length) checkBuilt();
    else redraw();
  },
  'builder-remove'(button) {
    game.built.splice(Number(button.dataset.position), 1);
    redraw();
  },
  'builder-clear'() {
    game.built = [];
    redraw();
  },
  'builder-solve'() {
    const { text } = buildTarget(game);
    speak(game.gameId === 'sentence' ? text : game.items[game.round].word);
    completeRound(false, wrongText(`Lösung: ${escapeHtml(text)}`));
  },

  'dictation-answer': checkDictation,
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && event.target.id === 'dictation-input') {
    event.preventDefault();
    checkDictation();
  }
});

/**
 * Step 5 – Dialog: three modes
 *   read  – listen and read, with optional English translation
 *   gaps  – choose the missing word for each gap
 *   role  – role-play: the browser speaks one part, the learner the other
 */
import { registerActions } from '../../core/actions.js';
import { sessionContext, markStepDone } from '../../core/session-context.js';
import { isSpeechSupported, speak, stopSpeaking } from '../../services/speech.js';
import { $, $$, escapeHtml, list } from '../../utils/dom.js';
import { GAP_PATTERN, gapsIn, removeGapMarkers } from '../../utils/german.js';
import { shuffle } from '../../utils/random.js';
import { speakButton } from '../shared.js';

const PASS_RATE_GAPS = 0.6;

/** The first speaker is shown left (A), everyone else right (B). */
function sideOf(line, lines) {
  return line.speaker === lines[0].speaker ? 'a' : 'b';
}

function voiceFor(side) {
  return side === 'a' ? { voice: 0, pitch: 1 } : { voice: 1, pitch: 0.85 };
}

function modeSwitch(mode) {
  const option = (id, label) =>
    `<button data-action="set-mode" data-mode="${id}" class="${mode === id ? 'is-active' : ''}">${label}</button>`;
  return `<div class="segmented">${option('read', 'Lesen & hören')}${option('gaps', 'Lücken')}${option('role', 'Rollenspiel')}</div>`;
}

function renderReadMode(lines) {
  const bubbles = list(lines, (line, index) => `
    <div class="bubble bubble-${sideOf(line, lines)}" id="bubble-${index}">
      ${speakButton(line.german)}
      <div>
        <div class="bubble-speaker">${escapeHtml(line.speaker)}</div>
        <div>${escapeHtml(line.german).replace(GAP_PATTERN, '<span class="gap-word">$1</span>')}</div>
        <div class="bubble-english" hidden>${escapeHtml(line.english)}</div>
      </div>
    </div>`);
  return `
    <div class="row">
      <button class="button button-ink" data-action="dialogue-play">▶ Dialog abspielen</button>
      <button class="button button-outline button-small" data-action="dialogue-toggle-english">Englisch an/aus</button>
    </div>
    <div class="dialogue">${bubbles}</div>`;
}

function renderGapMode(lines) {
  const wordBank = shuffle([...new Set(lines.flatMap((line) => gapsIn(line.german)))]);
  const options = '<option value="">…</option>' + list(wordBank, (word) => `<option>${escapeHtml(word)}</option>`);
  const bubbles = list(lines, (line) => {
    const text = escapeHtml(line.german).replace(
      GAP_PATTERN,
      (_, word) => `<select data-gap="${word}" aria-label="Lücke">${options}</select>`,
    );
    return `
      <div class="bubble bubble-${sideOf(line, lines)}">
        <div><div class="bubble-speaker">${escapeHtml(line.speaker)}</div><div>${text}</div></div>
      </div>`;
  });
  return `
    <p>Choose the right word for each gap, then check.</p>
    <div class="dialogue">${bubbles}</div>
    <div class="row">
      <button class="button button-ink" data-action="dialogue-check-gaps">Prüfen</button>
      <span class="counter" id="gap-score"></span>
    </div>`;
}

function renderRoleMode(lines) {
  const speakers = [...new Set(lines.map((line) => line.speaker))];
  return `
    <p>Pick your role. The browser voice speaks the other part; when it is your turn,
       say your line out loud, then reveal it to compare.</p>
    <div class="row">
      ${list(speakers, (speaker) => `
        <button class="button button-ink" data-action="roleplay-start" data-speaker="${escapeHtml(speaker)}">
          Ich bin ${escapeHtml(speaker)}
        </button>`)}
    </div>
    <div class="dialogue" id="roleplay"></div>`;
}

export function render(session, mode = 'read') {
  const { dialogue } = session;
  const body = { read: renderReadMode, gaps: renderGapMode, role: renderRoleMode }[mode](dialogue.lines);
  return `
    <div class="row row-between">
      <h2 class="no-margin">Dialog · ${escapeHtml(dialogue.title)}</h2>
      ${modeSwitch(mode)}
    </div>
    <p class="muted">${escapeHtml(dialogue.situation)}</p>
    ${body}`;
}

/* ---------- read mode ---------- */

function playDialogue() {
  const { lines } = sessionContext.session.dialogue;
  const highlight = (index) => {
    for (const bubble of $$('.bubble')) bubble.classList.remove('is-current');
    $(`#bubble-${index}`)?.classList.add('is-current');
  };

  if (!isSpeechSupported()) {
    markStepDone('dialogue');
    return;
  }
  stopSpeaking();
  lines.forEach((line, index) => {
    speak(line.german, {
      queue: true,
      ...voiceFor(sideOf(line, lines)),
      onStart: () => highlight(index),
      onEnd: index === lines.length - 1 ? () => { highlight(-1); markStepDone('dialogue'); } : undefined,
    });
  });
}

/* ---------- gap mode ---------- */

function checkGaps() {
  const selects = $$('select[data-gap]');
  let correct = 0;
  for (const select of selects) {
    const isCorrect = select.value === select.dataset.gap;
    select.classList.toggle('is-correct', isCorrect);
    select.classList.toggle('is-wrong', !isCorrect);
    if (isCorrect) correct += 1;
  }
  const allRight = correct === selects.length;
  $('#gap-score').textContent = `${correct} / ${selects.length} richtig${allRight ? ' — perfekt!' : ' — wrong ones are red'}`;
  if (correct / selects.length >= PASS_RATE_GAPS) markStepDone('dialogue');
}

/* ---------- role-play mode ---------- */

let roleplay = null;

function showNextRoleplayLine() {
  const container = $('#roleplay');
  const { lines } = sessionContext.session.dialogue;
  if (!container || !roleplay) return;

  if (roleplay.index >= lines.length) {
    container.insertAdjacentHTML('beforeend', '<p class="center"><b>Super! Rollenspiel beendet.</b></p>');
    markStepDone('dialogue');
    return;
  }

  const line = lines[roleplay.index];
  const side = sideOf(line, lines);

  if (line.speaker === roleplay.speaker) {
    container.insertAdjacentHTML('beforeend', `
      <div class="bubble bubble-${side} is-current">
        <div>
          <div class="bubble-speaker">Du (${escapeHtml(line.speaker)})</div>
          <div class="hint">${escapeHtml(line.english)}</div>
          <div class="roleplay-answer" hidden><b>${escapeHtml(removeGapMarkers(line.german))}</b></div>
          <button class="button button-ink button-small" data-action="roleplay-reveal">Zeigen & weiter</button>
        </div>
      </div>`);
  } else {
    container.insertAdjacentHTML('beforeend', `
      <div class="bubble bubble-${side}">
        ${speakButton(line.german)}
        <div><div class="bubble-speaker">${escapeHtml(line.speaker)}</div><div>${escapeHtml(removeGapMarkers(line.german))}</div></div>
      </div>`);
    const next = () => { roleplay.index += 1; showNextRoleplayLine(); };
    if (!speak(line.german, { ...voiceFor(side), onEnd: next })) setTimeout(next, 400);
  }
  container.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

registerActions({
  'dialogue-play': playDialogue,
  'dialogue-toggle-english'() {
    for (const element of $$('.bubble-english')) element.hidden = !element.hidden;
  },
  'dialogue-check-gaps': checkGaps,
  'roleplay-start'(button) {
    roleplay = { speaker: button.dataset.speaker, index: 0 };
    $('#roleplay').innerHTML = '';
    showNextRoleplayLine();
  },
  'roleplay-reveal'(button) {
    button.closest('.bubble').querySelector('.roleplay-answer').hidden = false;
    button.remove();
    const line = sessionContext.session.dialogue.lines[roleplay.index];
    const next = () => { roleplay.index += 1; showNextRoleplayLine(); };
    if (!speak(line.german, { onEnd: next })) next();
  },
});

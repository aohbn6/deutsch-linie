/**
 * Step 6 – Sprechen:
 *   A) Nachsprechen: repeat lines of the dialogue after the model voice.
 *      Speech recognition (where the browser has it) checks how many words came out;
 *      otherwise the learner rates each line.
 *   B) Prüfungsaufgabe: an exam-style speaking task. The learner prepares with the
 *      points and phrases, records a free answer, listens back, ticks a self-check
 *      and compares with the model answer.
 * Score: half repetition, half exam-task self-check.
 */
import { registerActions } from '../../core/actions.js';
import { sessionContext, submitStepResult } from '../../core/session-context.js';
import {
  isRecognitionSupported, isRecordingSupported, listen, recognitionErrorMessage, startRecording,
} from '../../services/voice-input.js';
import { stopSpeaking } from '../../services/speech.js';
import { $, $$, escapeHtml, list, showToast } from '../../utils/dom.js';
import { removeGapMarkers, spokenMatch } from '../../utils/german.js';
import { speakButton } from '../shared.js';

const MAX_REPEAT_LINES = 6;
/** Below this match a repeated line counts as "try again". */
const GOOD_MATCH = 0.8;
/** Speaking this long counts as "spoke freely for a minute". */
const FREE_SPEAKING_SECONDS = 60;

const state = {
  sessionId: null,
  repeatScores: [],
  listening: null,
  recording: null,
  recordingStartedAt: 0,
  timer: null,
  transcript: '',
  audioUrl: null,
};

function repeatLines(session) {
  return session.dialogue.lines.slice(0, MAX_REPEAT_LINES).map((line) => removeGapMarkers(line.german));
}

function resetState(session) {
  stopEverything();
  if (state.audioUrl) URL.revokeObjectURL(state.audioUrl);
  Object.assign(state, {
    sessionId: session.id,
    repeatScores: repeatLines(session).map(() => null),
    transcript: '',
    audioUrl: null,
  });
}

function stopEverything() {
  state.listening?.stop();
  state.listening = null;
  clearInterval(state.timer);
  state.timer = null;
}

/* ---------- rendering ---------- */

function renderRepeatControls(index) {
  if (isRecognitionSupported()) {
    return `<button class="button button-outline button-small" data-action="speaking-repeat" data-line="${index}">🎤 Nachsprechen</button>`;
  }
  return `
    <button class="button button-outline button-small" data-action="speaking-rate" data-line="${index}" data-score="1">✓ Geklappt</button>
    <button class="button button-outline button-small" data-action="speaking-rate" data-line="${index}" data-score="0">↻ Nochmal</button>`;
}

function renderRepeatResult(index) {
  const score = state.repeatScores[index];
  if (score === null || score === undefined) return '';
  const percent = Math.round(score * 100);
  return score >= GOOD_MATCH
    ? `<span class="text-correct">${percent} % ✓</span>`
    : `<span class="text-wrong">${percent} % – noch einmal</span>`;
}

function renderRecorder() {
  if (!isRecordingSupported()) {
    return '<p class="hint">This browser cannot record audio. Speak out loud anyway, then tick the self-check.</p>';
  }
  const recording = Boolean(state.recording);
  return `
    <div class="recorder ${recording ? 'is-recording' : ''}">
      <button class="button ${recording ? 'button-ink' : 'button-gold'}" data-action="speaking-record">
        ${recording ? '■ Aufnahme stoppen' : '● Aufnahme starten'}
      </button>
      <span class="counter" id="record-timer">${recording ? '0:00' : ''}</span>
      ${state.audioUrl ? `<audio controls src="${state.audioUrl}"></audio>` : ''}
    </div>
    ${isRecognitionSupported()
      ? `<div class="transcript" id="speaking-transcript" ${state.transcript ? '' : 'hidden'}>
           <div class="hint">Das hat die Spracherkennung verstanden:</div>
           <p>${escapeHtml(state.transcript)}</p>
         </div>`
      : ''}`;
}

export function render(session) {
  if (state.sessionId !== session.id) resetState(session);
  const { speaking } = session;
  const lines = repeatLines(session);

  return `
    <h2>Sprechen</h2>
    <h3>A · Nachsprechen</h3>
    <p class="muted no-margin-top">Listen to each line, then say it yourself.
      ${isRecognitionSupported() ? 'The microphone checks which words it understood.' : 'Rate yourself honestly.'}</p>
    <div class="repeat-lines">
      ${list(lines, (line, index) => `
        <div class="repeat-line">
          ${speakButton(line)}
          <span class="grow">${escapeHtml(line)}</span>
          <span class="repeat-controls">${renderRepeatControls(index)}</span>
          <span class="repeat-result" id="repeat-result-${index}">${renderRepeatResult(index)}</span>
        </div>`)}
    </div>

    <h3>B · Prüfungsaufgabe</h3>
    <div class="task-box">
      <div class="hint">${escapeHtml(speaking.examPart)}</div>
      <b>Aufgabe:</b> ${escapeHtml(speaking.task)}
      <ul>${list(speaking.points, (point) => `<li>${escapeHtml(point)}</li>`)}</ul>
    </div>
    <div class="two-columns">
      <div>
        <p class="muted no-margin-top">1 minute to prepare, then speak for about one minute. Use the phrases.</p>
        <div class="row">
          ${list(speaking.phrases, (phrase) => `<span class="phrase-chip">${escapeHtml(phrase)}</span>`)}
        </div>
        <div id="recorder-area">${renderRecorder()}</div>
      </div>
      <div>
        <h3 class="no-margin-top">Selbstcheck</h3>
        <ul class="self-check">
          ${list(speaking.points, (point, index) => `
            <li><label><input type="checkbox" data-self-check="${index}"> ${escapeHtml(point)}</label></li>`)}
          <li><label><input type="checkbox" id="self-check-time"> Ich habe mindestens eine Minute frei gesprochen.</label></li>
        </ul>
        <h3>Musterantwort</h3>
        <div class="row">
          ${speakButton(speaking.modelAnswer, { label: 'Musterantwort anhören' })}
          <button class="button button-outline button-small" data-action="speaking-toggle-model">Text zeigen</button>
        </div>
        <div class="model-text" id="speaking-model" hidden>${escapeHtml(speaking.modelAnswer)}</div>
      </div>
    </div>
    <div class="row">
      <button class="button button-ink" data-action="speaking-submit">Auswerten</button>
      <span class="counter" id="speaking-score"></span>
    </div>`;
}

function refreshRecorder() {
  const area = $('#recorder-area');
  if (area) area.innerHTML = renderRecorder();
}

/* ---------- A: repeat after the model ---------- */

function repeatLine(button) {
  const index = Number(button.dataset.line);
  const expected = repeatLines(sessionContext.session)[index];
  const result = $(`#repeat-result-${index}`);
  stopSpeaking();
  state.listening?.stop();
  result.innerHTML = '<span class="hint">Ich höre zu …</span>';

  let heard = '';
  state.listening = listen({
    onText: (text) => {
      heard = text;
      result.innerHTML = `<span class="hint">„${escapeHtml(text)}“</span>`;
    },
    onError: (code) => {
      result.innerHTML = `<span class="text-wrong">${escapeHtml(recognitionErrorMessage(code))}</span>`;
    },
    onEnd: () => {
      state.listening = null;
      if (!heard) return;
      const score = spokenMatch(expected, heard);
      state.repeatScores[index] = Math.max(state.repeatScores[index] ?? 0, score);
      result.innerHTML = `${renderRepeatResult(index)} <span class="hint">„${escapeHtml(heard)}“</span>`;
    },
  });
}

/* ---------- B: free speaking ---------- */

async function toggleRecording() {
  if (state.recording) {
    const { url, seconds } = await state.recording.stop();
    state.recording = null;
    stopEverything();
    if (state.audioUrl) URL.revokeObjectURL(state.audioUrl);
    state.audioUrl = url;
    refreshRecorder();
    if (seconds >= FREE_SPEAKING_SECONDS) $('#self-check-time').checked = true;
    showToast(`Aufnahme: ${seconds} Sekunden. Hör sie dir an und mach den Selbstcheck.`);
    return;
  }

  try {
    stopSpeaking();
    state.recording = await startRecording();
  } catch {
    showToast('Bitte erlaube den Zugriff auf das Mikrofon.');
    return;
  }
  state.recordingStartedAt = Date.now();
  state.transcript = '';
  refreshRecorder();
  state.timer = setInterval(() => {
    const seconds = Math.round((Date.now() - state.recordingStartedAt) / 1000);
    const timer = $('#record-timer');
    if (timer) timer.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }, 500);

  // Live transcript as extra feedback; recording works without it.
  let finished = '';
  state.listening = listen({
    onText: (text) => {
      state.transcript = text || finished;
      const box = $('#speaking-transcript');
      if (box) {
        box.hidden = false;
        box.querySelector('p').textContent = state.transcript;
      }
    },
    onError: () => {},
    onEnd: () => { finished = state.transcript; },
  }, true);
}

function submit() {
  const { speaking } = sessionContext.session;
  const repeatShare = state.repeatScores.reduce((sum, score) => sum + (score ?? 0), 0) / state.repeatScores.length;
  const checks = [...$$('[data-self-check]'), $('#self-check-time')];
  const taskShare = checks.filter((box) => box.checked).length / (speaking.points.length + 1);
  const percent = ((repeatShare + taskShare) / 2) * 100;
  $('#speaking-score').textContent = `Nachsprechen ${Math.round(repeatShare * 100)} % · Aufgabe ${Math.round(taskShare * 100)} %`;
  submitStepResult('speaking', percent, 'Sprechen');
}

/** Called when the learner leaves the step: the microphone must not stay on. */
export function leave() {
  if (state.recording) {
    state.recording.stop();
    state.recording = null;
  }
  stopEverything();
}

window.addEventListener('hashchange', leave);

registerActions({
  'speaking-repeat': repeatLine,
  'speaking-rate'(button) {
    const index = Number(button.dataset.line);
    state.repeatScores[index] = Number(button.dataset.score);
    $(`#repeat-result-${index}`).innerHTML = renderRepeatResult(index);
  },
  'speaking-record': toggleRecording,
  'speaking-toggle-model'() {
    const model = $('#speaking-model');
    model.hidden = !model.hidden;
  },
  'speaking-submit': submit,
});

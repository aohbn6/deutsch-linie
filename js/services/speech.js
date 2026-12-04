/**
 * Text-to-speech using the browser's built-in German voices (Web Speech API).
 */
import { removeGapMarkers } from '../utils/german.js';

const RATE_NORMAL = 0.95;
const RATE_SLOW = 0.68;

const synth = window.speechSynthesis ?? null;
let germanVoices = [];
let slowMode = false;

function loadVoices() {
  if (!synth) return;
  germanVoices = synth.getVoices().filter((voice) => /^de([-_]|$)/i.test(voice.lang));
}

if (synth) {
  loadVoices();
  synth.onvoiceschanged = loadVoices;
}

export const isSpeechSupported = () => synth !== null;

export function setSlowMode(enabled) {
  slowMode = enabled;
}

export function prepareForSpeech(text) {
  return removeGapMarkers(String(text)).replace(/\s\/\s/g, ', ').replace(/___/g, '…');
}

/**
 * Speaks a text.
 * @param {string} text
 * @param {object} [options]
 * @param {boolean} [options.queue] add to the queue instead of interrupting
 * @param {number} [options.voice] index of the German voice to use (for dialogues)
 * @param {number} [options.pitch]
 * @param {Function} [options.onStart]
 * @param {Function} [options.onEnd]
 */
export function speak(text, options = {}) {
  if (!synth) return false;
  if (!options.queue) synth.cancel();

  const utterance = new SpeechSynthesisUtterance(prepareForSpeech(text));
  utterance.lang = 'de-DE';
  if (germanVoices.length > 0) {
    utterance.voice = germanVoices[(options.voice ?? 0) % germanVoices.length];
  }
  utterance.rate = slowMode ? RATE_SLOW : RATE_NORMAL;
  utterance.pitch = options.pitch ?? 1;
  if (options.onStart) utterance.onstart = options.onStart;
  if (options.onEnd) utterance.onend = options.onEnd;

  synth.speak(utterance);
  return true;
}

export function stopSpeaking() {
  synth?.cancel();
}

/**
 * Small building blocks used by several components:
 * speaker buttons and the umlaut keyboard.
 */
import { registerActions } from '../core/actions.js';
import { speak, prepareForSpeech, isSpeechSupported } from '../services/speech.js';
import { escapeHtml, ICON_SPEAKER, showToast } from '../utils/dom.js';

export function speakButton(text, { className = 'speak-button', label = 'Anhören' } = {}) {
  return `
    <button class="${className}" data-action="speak" data-text="${escapeHtml(prepareForSpeech(text))}"
            aria-label="${escapeHtml(label)}">${ICON_SPEAKER}</button>`;
}

const UMLAUTS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

export function umlautKeyboard() {
  const keys = UMLAUTS.map(
    (char) => `<button type="button" data-action="insert-character" data-char="${char}">${char}</button>`,
  ).join('');
  return `<div class="umlaut-keyboard" aria-label="Sonderzeichen">${keys}</div>`;
}

/** Remembers the last text field so the umlaut keyboard knows where to type. */
let lastTextField = null;
document.addEventListener('focusin', (event) => {
  if (event.target.matches('input[type="text"], textarea')) lastTextField = event.target;
});

export function insertAtCursor(field, text) {
  const start = field.selectionStart ?? field.value.length;
  const end = field.selectionEnd ?? start;
  field.value = field.value.slice(0, start) + text + field.value.slice(end);
  field.focus();
  field.setSelectionRange(start + text.length, start + text.length);
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

registerActions({
  speak(button) {
    if (!isSpeechSupported()) {
      showToast('Speech is not available in this browser');
      return;
    }
    speak(button.dataset.text);
  },
  'insert-character'(button) {
    if (lastTextField?.isConnected) insertAtCursor(lastTextField, button.dataset.char);
  },
});

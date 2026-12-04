/**
 * "Paste Claude's correction" box: reads the list of mistakes from Claude's
 * answer and saves them to the Fehlerheft. Used in the writing step and on the
 * Fehlerheft page.
 */
import { registerActions } from '../core/actions.js';
import { parseCorrections } from '../services/correction-parser.js';
import { addMistakes } from '../services/progress.js';
import { escapeHtml, showToast } from '../utils/dom.js';

/** @param {string|null} sessionId session the corrected text belongs to, if any */
export function renderCorrectionImport(sessionId = null) {
  return `
    <div class="correction-import">
      <label class="hint" for="correction-paste">Paste Claude's answer here (the whole answer is fine – only the
        lines with „→“ are read):</label>
      <textarea id="correction-paste" class="prompt-copy" placeholder="ich habe gefahren → ich bin gefahren | Perfekt: haben/sein | …"></textarea>
      <div class="row">
        <button class="button button-ink button-small" data-action="correction-import"
                data-session="${escapeHtml(sessionId ?? '')}">Ins Fehlerheft übernehmen</button>
        <span class="counter" id="correction-import-result"></span>
      </div>
    </div>`;
}

registerActions({
  'correction-import'(button) {
    const field = document.querySelector('#correction-paste');
    const corrections = parseCorrections(field.value);
    if (corrections.length === 0) {
      showToast('Keine Zeilen mit „original → Korrektur“ gefunden.');
      return;
    }
    const sessionId = button.dataset.session || null;
    const added = addMistakes(corrections.map((correction) => ({ ...correction, source: 'claude', sessionId })));
    field.value = '';
    const result = document.querySelector('#correction-import-result');
    result.innerHTML = `${corrections.length} Fehler übernommen (${added} neu) · <a href="#fehlerheft">Fehlerheft öffnen ›</a>`;
    showToast(`${corrections.length} Fehler im Fehlerheft ✓`);
    document.dispatchEvent(new CustomEvent('mistakes-changed'));
  },
});

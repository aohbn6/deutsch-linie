/**
 * Reads a pasted list of corrections, one per line:
 *   original → correction | category | explanation
 * Tolerates list numbers, bullets, markdown, quotes and "->" instead of "→".
 * Pure function; tested in Node.
 */
import { matchCategory } from './mistake-categories.js';

const ARROW = /\s*(?:→|->|=>|⇒)\s*/;
const DECORATION = /\*\*|__|~~|`|[„“”"«»❌✅✔✗]/g;

function clean(part) {
  return part.replace(DECORATION, '').replace(/\s+/g, ' ').trim().replace(/^['‚‘]|['’]$/g, '');
}

export function parseCorrections(pasted) {
  const results = [];
  for (const rawLine of String(pasted).split(/\r?\n/)) {
    const line = rawLine.replace(/^\s*(?:\d+[.)]|[-*•–])\s*/, '');
    const arrow = line.match(ARROW);
    if (!arrow) continue;
    const original = clean(line.slice(0, arrow.index));
    const rest = line.slice(arrow.index + arrow[0].length);
    let [correction, category = '', ...explanation] = rest.split('|');
    if (explanation.length === 0 && !rest.includes('|')) {
      // "original → correction: explanation" or "… – explanation"
      const split = rest.match(/^(.*?)(?:\s+[–—-]\s+|:\s+)(.*)$/);
      correction = split ? split[1] : rest;
      explanation = split ? [split[2]] : [];
      category = '';
    }
    const fixed = clean(correction);
    if (!original || !fixed || original.length > 120 || fixed.length > 120) continue;
    results.push({
      original,
      correction: fixed,
      category: matchCategory(category || explanation.join(' ')),
      explanation: clean(explanation.join('|')),
    });
  }
  return results;
}

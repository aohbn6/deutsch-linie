/**
 * Free German proofreading through the public LanguageTool API (no key needed).
 * Limits of the free service: 20 requests per minute per IP, 20 KB per text.
 * The text is only sent when the learner presses the check button.
 * https://dev.languagetool.org/public-http-api
 */

import { categoryOfRule } from './mistake-categories.js';

const ENDPOINT = 'https://api.languagetool.org/v2/check';
const MAX_SUGGESTIONS = 3;

export class TextCheckError extends Error {
  constructor(code) {
    super(code);
    this.code = code; // 'rate-limit' | 'offline' | 'failed'
  }
}

/** Groups LanguageTool rule types into three kinds shown in different colours. */
function kindOf(match) {
  const type = match.rule?.issueType;
  const category = match.rule?.category?.id ?? '';
  if (type === 'misspelling' || category === 'TYPOS') return 'spelling';
  if (type === 'style' || category === 'STYLE' || category === 'REDUNDANCY') return 'style';
  return 'grammar';
}

/** Converts an API response into plain issues, sorted by position. Pure; tested in Node. */
export function toIssues(response) {
  return (response?.matches ?? [])
    .map((match) => ({
      offset: match.offset,
      length: match.length,
      message: match.message,
      replacements: (match.replacements ?? []).slice(0, MAX_SUGGESTIONS).map((replacement) => replacement.value),
      kind: kindOf(match),
      category: categoryOfRule(match.rule?.id, match.rule?.category?.id),
    }))
    .sort((a, b) => a.offset - b.offset);
}

/**
 * Checks a German text.
 * @returns {Promise<Array<{ offset, length, message, replacements: string[], kind }>>}
 */
export async function checkGermanText(text) {
  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      body: new URLSearchParams({ text, language: 'de-DE' }),
    });
  } catch {
    throw new TextCheckError('offline');
  }
  if (response.status === 429) throw new TextCheckError('rate-limit');
  if (!response.ok) throw new TextCheckError('failed');
  return toIssues(await response.json());
}

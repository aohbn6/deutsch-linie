/**
 * Categories of the Fehlerheft. LanguageTool rules and Claude corrections are
 * sorted into the same list, so repeated patterns become visible.
 * `practice` lists sessions whose grammar step trains the category.
 */
export const MISTAKE_CATEGORIES = [
  { id: 'Artikel & Kasus', practice: ['a21-10', 'a21-3', 'a22-2'] },
  { id: 'Adjektivendung', practice: ['a21-7', 'a21-8', 'b11-5'] },
  { id: 'Verbform & Konjugation', practice: ['a21-1', 'a22-10'] },
  { id: 'Perfekt: haben/sein', practice: ['a21-1'] },
  { id: 'Wortstellung', practice: ['a21-5', 'a21-12', 'a22-12', 'b11-7'] },
  { id: 'Präposition', practice: ['a21-9', 'a22-1', 'b11-6'] },
  { id: 'Rechtschreibung', practice: [] },
  { id: 'Groß-/Kleinschreibung', practice: [] },
  { id: 'Zeichensetzung', practice: ['b12-12'] },
  { id: 'Wortwahl', practice: [] },
  { id: 'Sonstiges', practice: [] },
];

export const CATEGORY_IDS = MISTAKE_CATEGORIES.map((category) => category.id);

/** Finds the category for a free-text label (e.g. written by Claude). */
export function matchCategory(label) {
  const text = String(label ?? '').toLowerCase();
  const exact = CATEGORY_IDS.find((id) => id.toLowerCase() === text.trim());
  if (exact) return exact;
  const rules = [
    [/artikel|kasus|dativ|akkusativ|genitiv|case/, 'Artikel & Kasus'],
    [/adjektiv|adjective|endung/, 'Adjektivendung'],
    [/wortstellung|satzbau|word order|stellung|position|to the end|satzende/, 'Wortstellung'],
    [/haben|sein|perfekt|auxiliary/, 'Perfekt: haben/sein'],
    [/verb|konjug|tense|zeitform|präteritum/, 'Verbform & Konjugation'],
    [/präposition|preposition/, 'Präposition'],
    [/groß|klein|capital/, 'Groß-/Kleinschreibung'],
    [/komma|zeichen|punct|comma/, 'Zeichensetzung'],
    [/recht|spelling|tipp/, 'Rechtschreibung'],
    [/wortwahl|word choice|vocab|ausdruck/, 'Wortwahl'],
  ];
  return rules.find(([pattern]) => pattern.test(text))?.[1] ?? 'Sonstiges';
}

/** Maps a LanguageTool rule (id and category id) to a Fehlerheft category. */
export function categoryOfRule(ruleId = '', categoryId = '') {
  const id = `${ruleId} ${categoryId}`.toUpperCase();
  if (/CASING|UPPERCASE|LOWERCASE|GROSS|KLEIN/.test(id)) return 'Groß-/Kleinschreibung';
  if (/TYPOS|SPELL|MORFOLOGIK/.test(id)) return 'Rechtschreibung';
  if (/COMMA|KOMMA|PUNCTUATION|TYPOGRAPHY/.test(id)) return 'Zeichensetzung';
  if (/ADJ/.test(id)) return 'Adjektivendung';
  if (/AGREEMENT|KONGRUENZ|DE_CASE|ARTIKEL|DET_|GENUS/.test(id)) return 'Artikel & Kasus';
  if (/PERFEKT|HABEN_SEIN|AUX/.test(id)) return 'Perfekt: haben/sein';
  if (/VERB|KONJUGATION|SUBJECT_VERB/.test(id)) return 'Verbform & Konjugation';
  if (/PREP|PRAEP/.test(id)) return 'Präposition';
  if (/WORD_ORDER|SATZSTELLUNG|SUBORDINATE/.test(id)) return 'Wortstellung';
  if (/CONFUSED|COLLOCATION|STYLE|REDUNDANCY|SEMANTICS/.test(id)) return 'Wortwahl';
  return 'Sonstiges';
}

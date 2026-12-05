/**
 * Tabs that group the practice pages under the „Üben“ menu item:
 * course words, word order, strong verbs and everyday spoken German.
 */
const TABS = [
  { route: 'wortschatz', label: 'Wörter' },
  { route: 'satzbau', label: 'Satzbau' },
  { route: 'verben', label: 'Starke Verben' },
  { route: 'alltag', label: 'Alltagsdeutsch' },
];

export const PRACTICE_ROUTES = ['vocabulary-bank', 'word-order', 'verb-trainer', 'everyday'];

export function renderPracticeTabs(active) {
  return `
    <nav class="practice-tabs" aria-label="Üben">
      ${TABS.map((tab) => `<a href="#${tab.route}" class="${tab.route === active ? 'is-active' : ''}"
        ${tab.route === active ? 'aria-current="page"' : ''}>${tab.label}</a>`).join('')}
    </nav>`;
}

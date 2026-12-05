/**
 * Tabs that group the vocabulary practice pages under the „Wortschatz“ menu item:
 * course words, strong verbs and everyday spoken German.
 */
const TABS = [
  { route: 'wortschatz', label: 'Wörter' },
  { route: 'verben', label: 'Starke Verben' },
  { route: 'alltag', label: 'Alltagsdeutsch' },
];

export const PRACTICE_ROUTES = ['vocabulary-bank', 'verb-trainer', 'everyday'];

export function renderPracticeTabs(active) {
  return `
    <nav class="practice-tabs" aria-label="Wortschatz">
      ${TABS.map((tab) => `<a href="#${tab.route}" class="${tab.route === active ? 'is-active' : ''}"
        ${tab.route === active ? 'aria-current="page"' : ''}>${tab.label}</a>`).join('')}
    </nav>`;
}

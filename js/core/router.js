/**
 * Hash-based routing. Routes:
 *   #            → home
 *   #a21         → level overview
 *   #a21-3       → session 3 of level A2.1
 *   #a21-test    → end-of-level mock exam (Modultest)
 *   #wortschatz  → vocabulary trainer
 *   #grammatik   → grammar index
 *   #lehrplan    → curriculum and progression
 *   #fortschritt → progress dashboard
 *   #fehlerheft  → personal mistake notebook
 *   #verben      → strong-verbs trainer
 *   #alltag      → everyday spoken German
 *   #satzbau     → word-order trainer
 */
import { LEVELS } from '../config.js';
import { getSession } from '../../data/index.js';

export function parseRoute(hash = location.hash) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));

  if (getSession(id)) return { name: 'session', sessionId: id };
  if (LEVELS[id]) return { name: 'level', levelId: id };
  const testMatch = id.match(/^(\w+)-test$/);
  if (testMatch && LEVELS[testMatch[1]]) return { name: 'level-test', levelId: testMatch[1] };
  if (id === 'wortschatz') return { name: 'vocabulary-bank' };
  if (id === 'grammatik') return { name: 'grammar-index' };
  if (id === 'lehrplan') return { name: 'curriculum' };
  if (id === 'fortschritt') return { name: 'progress' };
  if (id === 'fehlerheft') return { name: 'mistake-book' };
  if (id === 'verben') return { name: 'verb-trainer' };
  if (id === 'alltag') return { name: 'everyday' };
  if (id === 'satzbau') return { name: 'word-order' };
  return { name: 'home' };
}

export function navigate(hash) {
  if (location.hash.slice(1) === hash) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    location.hash = hash;
  }
}

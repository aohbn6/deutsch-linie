/**
 * Curriculum structure: grammar strands (spiral progression).
 *
 * Each strand is one grammatical area, listed as the sessions that introduce
 * and then extend it, in course order. A session's prerequisites are the
 * sessions just before it in each strand it belongs to.
 * Rules (checked by `npm run validate`):
 *   - every session belongs to at least one strand
 *   - sessions in a strand are in ascending course order
 */
import { SESSIONS } from './index.js';

export const STRANDS = [
  {
    id: 'past',
    title: 'Vergangenheit erzählen',
    sessions: ['a21-1', 'a21-2', 'a22-10', 'a22-11', 'b11-1'],
  },
  {
    id: 'modality',
    title: 'Modalverben und Konjunktiv II',
    sessions: ['a21-4', 'a22-6', 'b11-3', 'b12-1', 'b12-11'],
  },
  {
    id: 'cases',
    title: 'Kasus und Präpositionen',
    sessions: ['a21-3', 'a21-9', 'a21-10', 'a22-2', 'a22-10', 'b11-6', 'b12-3'],
  },
  {
    id: 'adjectives',
    title: 'Adjektive und Partizipien',
    sessions: ['a21-7', 'a21-8', 'a21-11', 'b11-5', 'b12-2'],
  },
  {
    id: 'verbs',
    title: 'Verben und ihre Ergänzungen',
    sessions: ['a21-6', 'a21-10', 'a22-1', 'b11-10', 'b11-11', 'b12-6'],
  },
  {
    id: 'clauses',
    title: 'Nebensätze und Konnektoren',
    sessions: ['a21-5', 'a21-12', 'a22-3', 'a22-11', 'a22-12', 'b11-1', 'b11-7', 'b11-12', 'b12-5', 'b12-12'],
  },
  {
    id: 'relative',
    title: 'Relativsätze',
    sessions: ['a22-4', 'a22-5', 'b11-9', 'b12-7'],
  },
  {
    id: 'infinitive',
    title: 'Infinitivkonstruktionen',
    sessions: ['a22-7', 'a22-9', 'b11-10', 'b12-10'],
  },
  {
    id: 'passive',
    title: 'Passiv und Passiversatz',
    sessions: ['a22-8', 'b11-2', 'b11-8', 'b12-8'],
  },
  {
    id: 'future',
    title: 'Zukunft und Vermutung',
    sessions: ['b11-4'],
  },
  {
    id: 'reported-speech',
    title: 'Redewiedergabe',
    sessions: ['a21-5', 'a22-3', 'b12-4'],
  },
  {
    id: 'register',
    title: 'Register: formell und umgangssprachlich',
    sessions: ['a22-5', 'b11-11', 'b12-9', 'b12-11'],
  },
];

const courseIndex = new Map(SESSIONS.map((session, index) => [session.id, index]));

export function strandsOf(sessionId) {
  return STRANDS.filter((strand) => strand.sessions.includes(sessionId));
}

/** Sessions that directly prepare this one (the previous step in each of its strands). */
export function prerequisitesOf(sessionId) {
  const ids = strandsOf(sessionId)
    .map((strand) => strand.sessions[strand.sessions.indexOf(sessionId) - 1])
    .filter(Boolean);
  return [...new Set(ids)].sort((a, b) => courseIndex.get(a) - courseIndex.get(b));
}

/** Sessions that continue this one (the next step in each of its strands). */
export function followUpsOf(sessionId) {
  const ids = strandsOf(sessionId)
    .map((strand) => strand.sessions[strand.sessions.indexOf(sessionId) + 1])
    .filter(Boolean);
  return [...new Set(ids)].sort((a, b) => courseIndex.get(a) - courseIndex.get(b));
}

export function courseOrder(sessionId) {
  return courseIndex.get(sessionId);
}

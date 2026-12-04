/**
 * Central access point for all course content.
 * Each level file exports an array of session objects (see docs/CONTENT.md).
 */
import a21 from './levels/a21.js';
import a22 from './levels/a22.js';
import b11 from './levels/b11.js';
import b12 from './levels/b12.js';
import beruf from './levels/beruf.js';

export const SESSIONS = [...a21, ...a22, ...b11, ...b12, ...beruf];

const sessionsById = new Map(SESSIONS.map((session) => [session.id, session]));

export function getSession(id) {
  return sessionsById.get(id) ?? null;
}

export function getSessionsByLevel(levelId) {
  return SESSIONS
    .filter((session) => session.level === levelId)
    .sort((a, b) => a.number - b.number);
}

export function getNeighbours(session) {
  const list = getSessionsByLevel(session.level);
  const index = list.indexOf(session);
  return { previous: list[index - 1] ?? null, next: list[index + 1] ?? null };
}

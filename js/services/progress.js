/**
 * Learner progress, stored in localStorage of the current browser.
 * The app keeps working (in memory) if storage is unavailable.
 *
 * Shape:
 * {
 *   sessions: { [sessionId]: { completed: { [stepId]: true }, quizScores: { [quizId]: percent } } },
 *   drafts:   { [sessionId]: string },
 *   lastSessionId: string | null,
 *   slowSpeech: boolean
 * }
 */
import { STEPS, QUIZZES, STORAGE_KEY, LEGACY_STORAGE_KEY } from '../config.js';

const emptyState = () => ({ sessions: {}, drafts: {}, lastSessionId: null, slowSpeech: false });

let state = load();

function readStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Converts progress saved by the first version of the site (short step ids). */
function migrateLegacy(legacy) {
  const stepIds = { v: 'vocabulary', g: 'grammar', h: 'listening', w: 'writing', d: 'dialogue', q: 'quiz', s: 'games' };
  const quizIds = { q1: 'vocabulary', q2: 'grammar', q3: 'mixed' };
  const migrated = emptyState();

  for (const [sessionId, old] of Object.entries(legacy.done ?? {})) {
    const entry = { completed: {}, quizScores: {} };
    for (const [key, value] of Object.entries(old)) {
      if (stepIds[key]) entry.completed[stepIds[key]] = true;
      if (quizIds[key]) entry.quizScores[quizIds[key]] = value;
    }
    migrated.sessions[sessionId] = entry;
  }
  migrated.drafts = legacy.txt ?? {};
  migrated.lastSessionId = legacy.last ?? null;
  migrated.slowSpeech = Boolean(legacy.spd);
  return migrated;
}

function load() {
  const current = readStorage(STORAGE_KEY);
  if (current) return { ...emptyState(), ...current };
  const legacy = readStorage(LEGACY_STORAGE_KEY);
  return legacy ? migrateLegacy(legacy) : emptyState();
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be disabled (private mode, sandbox). Progress then lasts for this visit only.
  }
}

function sessionEntry(sessionId) {
  if (!state.sessions[sessionId]) {
    state.sessions[sessionId] = { completed: {}, quizScores: {} };
  }
  return state.sessions[sessionId];
}

export function isStepCompleted(sessionId, stepId) {
  return Boolean(state.sessions[sessionId]?.completed[stepId]);
}

export function completedStepCount(sessionId) {
  return STEPS.filter((step) => isStepCompleted(sessionId, step.id)).length;
}

export function isSessionCompleted(sessionId) {
  return completedStepCount(sessionId) === STEPS.length;
}

/** Marks a step as done. Returns true if this completed the whole session. */
export function completeStep(sessionId, stepId) {
  const wasComplete = isSessionCompleted(sessionId);
  sessionEntry(sessionId).completed[stepId] = true;
  state.lastSessionId = sessionId;
  save();
  return !wasComplete && isSessionCompleted(sessionId);
}

/** Stores the best score of a quiz. The quiz step is done once all three were taken. */
export function recordQuizScore(sessionId, quizId, percent) {
  const entry = sessionEntry(sessionId);
  entry.quizScores[quizId] = Math.max(entry.quizScores[quizId] ?? 0, percent);
  save();
  const allTaken = QUIZZES.every((quiz) => entry.quizScores[quiz.id] !== undefined);
  return allTaken ? completeStep(sessionId, 'quiz') : false;
}

export function quizScore(sessionId, quizId) {
  return state.sessions[sessionId]?.quizScores[quizId];
}

export function getDraft(sessionId) {
  return state.drafts[sessionId] ?? '';
}

export function saveDraft(sessionId, text) {
  state.drafts[sessionId] = text;
  save();
}

export function setLastSession(sessionId) {
  state.lastSessionId = sessionId;
  save();
}

export const getLastSessionId = () => state.lastSessionId;

export const isSlowSpeech = () => state.slowSpeech;

export function setSlowSpeech(enabled) {
  state.slowSpeech = enabled;
  save();
}

export function resetProgress() {
  state = { ...emptyState(), slowSpeech: state.slowSpeech };
  save();
}

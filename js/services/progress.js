/**
 * Learner progress, stored in localStorage of the current browser.
 * The app keeps working (in memory) if storage is unavailable.
 *
 * Shape:
 * {
 *   sessions: {
 *     [sessionId]: {
 *       completed:  { [stepId]: true },      // step mastered (best score ≥ MASTERY)
 *       bestScores: { [stepId]: percent },   // best result per step
 *       quizScores: { [quizId]: percent }    // best result per quiz
 *     }
 *   },
 *   drafts:        { [sessionId]: { text, at } },
 *   review:        { [key]: { sessionId, kind, exercise?, box: 1–6, due: 'YYYY-MM-DD', at } },
 *                  key = the word (kind 'word') or 'grammar:<sessionId>:<index>' (kind 'grammar')
 *   tests:         { [levelId]: { best: percent, passed: boolean } },  // Modultest results
 *   mistakes:      { [id]: { original, correction, category, explanation, context, source, count, at } },
 *   customWords:   { [id]: { word, forms, english, example, at } },
 *                  deleted mistakes and words are kept as { deleted: true, at } so deletions sync
 * Review keys by kind: word → the word, grammar → 'grammar:<session>:<index>',
 *   mistake → 'mistake:<id>', verb → 'verb:<infinitive>'.
 *   activeDays:    ['YYYY-MM-DD', …],
 *   lastSessionId: string | null,
 *   slowSpeech:    boolean,          // device setting, not synced
 *   updatedAt:     ms timestamp of the last change,
 *   resetAt:       ms timestamp of the last reset
 * }
 * `at` timestamps let two copies be merged (see progress-merge.js).
 */
import { MASTERY, QUIZZES, REVIEW_INTERVALS, STEPS, STORAGE_KEY, LEGACY_STORAGE_KEY } from '../config.js';
import { emptyProgress, mergeProgress, normalizeProgress } from './progress-merge.js';

const emptyState = emptyProgress;
const normalize = normalizeProgress;
const saveListeners = new Set();

/* ---------- storage ---------- */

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
    const entry = { completed: {}, bestScores: {}, quizScores: {} };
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
  if (current) return normalize(current);
  const legacy = readStorage(LEGACY_STORAGE_KEY);
  return legacy ? migrateLegacy(legacy) : emptyState();
}

/** Loaded once at start-up, after the helpers above are defined. */
let state = load();

function writeLocal() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be disabled (private mode, sandbox). Progress then lasts for this visit only.
  }
}

/** Persists a local change and tells listeners (the cloud sync) about it. */
function save() {
  state.updatedAt = Date.now();
  writeLocal();
  for (const listener of saveListeners) listener();
}

/* ---------- sync support ---------- */

/** Called after every local change. Returns an unsubscribe function. */
export function onProgressSaved(listener) {
  saveListeners.add(listener);
  return () => saveListeners.delete(listener);
}

export function getProgressSnapshot() {
  return normalize(state);
}

/** Replaces the state with an already merged copy (from the sync service). */
export function applySyncedProgress(merged) {
  state = normalize({ ...merged, slowSpeech: state.slowSpeech });
  writeLocal();
}

/* ---------- dates ---------- */

/** Local calendar date as YYYY-MM-DD (not UTC). */
export function localDate(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function addDays(isoDate, days) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return localDate(new Date(year, month - 1, day + days));
}

function recordActivity() {
  const today = localDate();
  if (!state.activeDays.includes(today)) state.activeDays.push(today);
}

/* ---------- sessions and steps ---------- */

function sessionEntry(sessionId) {
  state.sessions[sessionId] ??= { completed: {}, bestScores: {}, quizScores: {} };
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

export function bestScore(sessionId, stepId) {
  return state.sessions[sessionId]?.bestScores[stepId];
}

/**
 * Records the result of a step. The step is marked as mastered once the best
 * score reaches the MASTERY threshold.
 * @returns {{ passed: boolean, threshold: number, sessionFinished: boolean }}
 */
export function recordStepResult(sessionId, stepId, percent) {
  const entry = sessionEntry(sessionId);
  const wasComplete = isSessionCompleted(sessionId);
  const threshold = MASTERY[stepId];

  entry.bestScores[stepId] = Math.max(entry.bestScores[stepId] ?? 0, Math.round(percent));
  const passed = percent >= threshold;
  if (passed) entry.completed[stepId] = true;

  state.lastSessionId = sessionId;
  recordActivity();
  save();
  return { passed, threshold, sessionFinished: !wasComplete && isSessionCompleted(sessionId) };
}

/**
 * Stores the best score of a quiz. The quiz step is mastered once each of the
 * three quizzes reaches the threshold; its step score is their average.
 * @returns {{ passed: boolean, threshold: number, sessionFinished: boolean, quizStepDone: boolean }}
 */
export function recordQuizScore(sessionId, quizId, percent) {
  const entry = sessionEntry(sessionId);
  const wasComplete = isSessionCompleted(sessionId);
  entry.quizScores[quizId] = Math.max(entry.quizScores[quizId] ?? 0, Math.round(percent));

  const scores = QUIZZES.map((quiz) => entry.quizScores[quiz.id]);
  const allTaken = scores.every((score) => score !== undefined);
  const allPassed = allTaken && scores.every((score) => score >= MASTERY.quiz);
  if (allTaken) {
    const average = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
    entry.bestScores.quiz = Math.max(entry.bestScores.quiz ?? 0, average);
  }
  if (allPassed) entry.completed.quiz = true;

  state.lastSessionId = sessionId;
  recordActivity();
  save();
  return {
    passed: percent >= MASTERY.quiz,
    threshold: MASTERY.quiz,
    sessionFinished: !wasComplete && isSessionCompleted(sessionId),
    quizStepDone: allPassed,
  };
}

export function quizScore(sessionId, quizId) {
  return state.sessions[sessionId]?.quizScores[quizId];
}

/** All quiz scores of all sessions (for averages on the dashboard). */
export function allQuizScores() {
  return Object.values(state.sessions).flatMap((entry) => Object.values(entry.quizScores));
}

/* ---------- drafts and settings ---------- */

export function getDraft(sessionId) {
  return state.drafts[sessionId]?.text ?? '';
}

export function saveDraft(sessionId, text) {
  if (getDraft(sessionId) === text) return;
  state.drafts[sessionId] = { text, at: Date.now() };
  save();
}

export function setLastSession(sessionId) {
  if (state.lastSessionId === sessionId) return;
  state.lastSessionId = sessionId;
  save();
}

export const getLastSessionId = () => state.lastSessionId;

export const isSlowSpeech = () => state.slowSpeech;

export function setSlowSpeech(enabled) {
  state.slowSpeech = enabled;
  writeLocal(); // device setting: not synced
}

/* ---------- study days ---------- */

export function activeDayCount() {
  return state.activeDays.length;
}

/** Consecutive study days up to today (or up to yesterday if not studied yet today). */
export function currentStreak() {
  const days = new Set(state.activeDays);
  let day = localDate();
  if (!days.has(day)) day = addDays(day, -1);
  let streak = 0;
  while (days.has(day)) {
    streak += 1;
    day = addDays(day, -1);
  }
  return streak;
}

/** Study activity for the last `count` days, oldest first. */
export function recentActivity(count = 14) {
  const days = new Set(state.activeDays);
  const today = localDate();
  return Array.from({ length: count }, (_, i) => {
    const date = addDays(today, i - count + 1);
    return { date, active: days.has(date) };
  });
}

/* ---------- review queue (Leitner boxes) ---------- */

const LAST_BOX = REVIEW_INTERVALS.length;

/** Adds a word that was not known, or sends it back to box 1. */
export function addToReview(sessionId, word) {
  state.review[word] = { sessionId, kind: 'word', box: 1, due: localDate(), at: Date.now() };
  save();
}

export const grammarReviewKey = (sessionId, exerciseIndex) => `grammar:${sessionId}:${exerciseIndex}`;

/** Adds a grammar exercise that was answered wrongly, or sends it back to box 1. */
export function addGrammarReview(sessionId, exerciseIndex) {
  state.review[grammarReviewKey(sessionId, exerciseIndex)] = {
    sessionId, kind: 'grammar', exercise: exerciseIndex, box: 1, due: localDate(), at: Date.now(),
  };
  save();
}

/** Moves a reviewed word up one box (known) or back to box 1 (not known). */
export function recordReview(word, known) {
  const item = state.review[word];
  if (!item) return;
  recordActivity();
  const at = Date.now();
  if (!known) {
    state.review[word] = { ...item, box: 1, due: localDate(), at };
  } else if (item.box >= LAST_BOX) {
    // Mastered: kept as box 6 (not due again) so the removal also syncs to other devices.
    state.review[word] = { ...item, box: LAST_BOX + 1, due: '9999-12-31', at };
  } else {
    const box = item.box + 1;
    state.review[word] = { ...item, box, due: addDays(localDate(), REVIEW_INTERVALS[box - 1]), at };
  }
  save();
}

/** Review items due today. `kind` is 'word' (default) or 'grammar'. */
export function dueReviewItems(kind) {
  const today = localDate();
  return Object.entries(state.review)
    .filter(([, item]) => item.box <= LAST_BOX && item.due <= today)
    .map(([key, item]) => ({ word: key, key, ...item, kind: item.kind ?? 'word' }))
    .filter((item) => !kind || item.kind === kind);
}

export function reviewBoxCounts() {
  const counts = Array(LAST_BOX).fill(0);
  for (const item of Object.values(state.review)) {
    if (item.box <= LAST_BOX) counts[item.box - 1] += 1;
  }
  return counts;
}

/* ---------- Fehlerheft (personal mistakes) ---------- */

const MAX_MISTAKES = 300;
const MAX_CUSTOM_WORDS = 500;
const CONTEXT_LENGTH = 160;

/** Same mistake → same id, so repeats are counted instead of duplicated. */
export function mistakeId(original, correction) {
  const text = `${original}→${correction}`.toLowerCase().replace(/\s+/g, ' ').trim();
  let hash = 0;
  for (const char of text) hash = (Math.imul(hash, 31) + char.codePointAt(0)) | 0;
  return `m${(hash >>> 0).toString(36)}`;
}

const isLive = (item) => item && !item.deleted;

function trimToLimit(collection, limit) {
  const live = Object.entries(collection).filter(([, item]) => isLive(item)).sort(([, a], [, b]) => a.at - b.at);
  for (const [id] of live.slice(0, Math.max(0, live.length - limit))) collection[id] = { deleted: true, at: Date.now() };
}

/**
 * Saves mistakes and puts each into the review queue.
 * @param {Array<{ original, correction, category, explanation?, context?, source, sessionId? }>} entries
 * @returns {number} how many were new
 */
export function addMistakes(entries) {
  let added = 0;
  const at = Date.now();
  for (const entry of entries) {
    const original = String(entry.original ?? '').trim();
    const correction = String(entry.correction ?? '').trim();
    if (!original || !correction || original === correction) continue;
    const id = mistakeId(original, correction);
    const existing = state.mistakes[id];
    state.mistakes[id] = {
      original,
      correction,
      category: entry.category || 'Sonstiges',
      explanation: String(entry.explanation ?? '').trim(),
      context: String(entry.context ?? '').trim().slice(0, CONTEXT_LENGTH),
      source: entry.source ?? 'manual',
      sessionId: entry.sessionId ?? null,
      count: isLive(existing) ? (existing.count ?? 1) + 1 : 1,
      at,
    };
    if (!isLive(existing)) added += 1;
    state.review[`mistake:${id}`] = { sessionId: entry.sessionId ?? null, kind: 'mistake', mistakeId: id, box: 1, due: localDate(), at };
  }
  trimToLimit(state.mistakes, MAX_MISTAKES);
  recordActivity();
  save();
  return added;
}

export function getMistakes() {
  return Object.entries(state.mistakes)
    .filter(([, item]) => isLive(item))
    .map(([id, item]) => ({ id, ...item }))
    .sort((a, b) => b.at - a.at);
}

export function getMistake(id) {
  return isLive(state.mistakes[id]) ? { id, ...state.mistakes[id] } : null;
}

export function deleteMistake(id) {
  const at = Date.now();
  state.mistakes[id] = { deleted: true, at };
  const key = `mistake:${id}`;
  if (state.review[key]) state.review[key] = { ...state.review[key], box: LAST_BOX + 1, due: '9999-12-31', at };
  save();
}

/* ---------- own words ---------- */

export function addCustomWord({ word, forms = '', english, example = '' }) {
  const id = `w${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const at = Date.now();
  state.customWords[id] = { word: word.trim(), forms: forms.trim(), english: english.trim(), example: example.trim(), at };
  state.review[word.trim()] = { sessionId: 'own', kind: 'word', box: 1, due: localDate(), at };
  trimToLimit(state.customWords, MAX_CUSTOM_WORDS);
  save();
  return id;
}

export function getCustomWords() {
  return Object.entries(state.customWords)
    .filter(([, item]) => isLive(item))
    .map(([id, item]) => ({ id, ...item }))
    .sort((a, b) => b.at - a.at);
}

export function deleteCustomWord(id) {
  const word = state.customWords[id]?.word;
  const at = Date.now();
  state.customWords[id] = { deleted: true, at };
  if (word && state.review[word]?.sessionId === 'own') {
    state.review[word] = { ...state.review[word], box: LAST_BOX + 1, due: '9999-12-31', at };
  }
  save();
}

/* ---------- strong verbs ---------- */

export const verbReviewKey = (infinitive) => `verb:${infinitive}`;

/** First practice of a verb: known → box 2, not known → box 1. Later practice moves it like any card. */
export function recordVerbPractice(infinitive, known) {
  const key = verbReviewKey(infinitive);
  if (!state.review[key]) {
    const box = known ? 2 : 1;
    state.review[key] = {
      sessionId: null, kind: 'verb', box, due: addDays(localDate(), REVIEW_INTERVALS[box - 1]), at: Date.now(),
    };
    recordActivity();
    save();
    return;
  }
  recordReview(key, known);
}

/** Box of a verb: 0 = never practised, 1–5 learning, 6 = mastered. */
export const verbBox = (infinitive) => state.review[verbReviewKey(infinitive)]?.box ?? 0;

/* ---------- end-of-level mock exams ---------- */

/**
 * Stores the result of a Modultest.
 * @returns {{ passed: boolean, best: number, firstPass: boolean }}
 */
export function recordTestResult(levelId, percent, passMark) {
  const previous = state.tests[levelId];
  const passed = percent >= passMark;
  const best = Math.max(previous?.best ?? 0, Math.round(percent));
  state.tests[levelId] = { best, passed: Boolean(previous?.passed) || passed };
  recordActivity();
  save();
  return { passed, best, firstPass: passed && !previous?.passed };
}

export const testResult = (levelId) => state.tests[levelId] ?? null;

/* ---------- backup and reset ---------- */

/** Progress as a compact text code that can be pasted on another device. */
export function exportProgress() {
  const bytes = new TextEncoder().encode(JSON.stringify(state));
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

/**
 * Merges progress from a backup code into this browser (nothing is lost).
 * @returns {boolean} true if the code was valid
 */
export function importProgress(code) {
  try {
    const bytes = Uint8Array.from(atob(code.trim()), (char) => char.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (typeof parsed !== 'object' || typeof parsed.sessions !== 'object') return false;
    state = mergeProgress(state, parsed);
    save();
    return true;
  } catch {
    return false;
  }
}

/** Deletes all progress, on every synced device. */
export function resetProgress() {
  state = { ...emptyState(), slowSpeech: state.slowSpeech, resetAt: Date.now() };
  save();
}

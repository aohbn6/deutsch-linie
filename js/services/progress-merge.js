/**
 * Merging two copies of the progress state (e.g. this browser and the cloud).
 * Pure functions, no DOM: used by the sync service and tested in Node.
 *
 * Rules:
 *   - mastered steps are never lost (logical OR)
 *   - scores keep the best value
 *   - study days are the union of both
 *   - Modultest results keep the best score; a pass is never lost
 *   - drafts, review items, mistakes and own words keep the most recently changed
 *     version (deleted entries are kept as { deleted: true, at } so the deletion syncs)
 *   - lastSessionId comes from the copy changed most recently
 *   - a reset wipes everything that was changed before the reset
 *   - device settings (slowSpeech) stay local
 */

export function emptyProgress() {
  return {
    sessions: {},
    drafts: {},
    review: {},
    tests: {},
    mistakes: {},
    customWords: {},
    activeDays: [],
    lastSessionId: null,
    slowSpeech: false,
    updatedAt: 0,
    resetAt: 0,
  };
}

/** Brings any stored shape (older versions included) to the current one. */
export function normalizeProgress(raw) {
  const result = { ...emptyProgress(), ...(raw ?? {}) };

  result.sessions = { ...result.sessions };
  for (const [id, entry] of Object.entries(result.sessions)) {
    result.sessions[id] = {
      completed: { ...(entry?.completed ?? {}) },
      bestScores: { ...(entry?.bestScores ?? {}) },
      quizScores: { ...(entry?.quizScores ?? {}) },
    };
  }

  result.drafts = Object.fromEntries(
    Object.entries(result.drafts ?? {}).map(([id, draft]) => [
      id,
      typeof draft === 'string' ? { text: draft, at: 0 } : { text: draft?.text ?? '', at: draft?.at ?? 0 },
    ]),
  );

  result.review = Object.fromEntries(
    Object.entries(result.review ?? {}).map(([word, item]) => [word, { ...item, at: item?.at ?? 0 }]),
  );

  for (const key of ['mistakes', 'customWords']) {
    result[key] = Object.fromEntries(
      Object.entries(result[key] ?? {}).map(([id, item]) => [id, { ...item, at: item?.at ?? 0 }]),
    );
  }

  result.tests = Object.fromEntries(
    Object.entries(result.tests ?? {}).map(([levelId, test]) => [
      levelId,
      { best: Number(test?.best) || 0, passed: Boolean(test?.passed) },
    ]),
  );

  result.activeDays = [...new Set(result.activeDays ?? [])].sort();
  return result;
}

function mergeMaxMap(a = {}, b = {}) {
  const result = { ...a };
  for (const [key, value] of Object.entries(b)) result[key] = Math.max(result[key] ?? -Infinity, value);
  return result;
}

function mergeOrMap(a = {}, b = {}) {
  const result = { ...a };
  for (const [key, value] of Object.entries(b)) if (value) result[key] = true;
  return result;
}

function mergeTests(a = {}, b = {}) {
  const result = { ...a };
  for (const [levelId, test] of Object.entries(b)) {
    const current = result[levelId];
    result[levelId] = current
      ? { best: Math.max(current.best, test.best), passed: current.passed || test.passed }
      : test;
  }
  return result;
}

function mergeByTimestamp(a = {}, b = {}) {
  const result = { ...a };
  for (const [key, value] of Object.entries(b)) {
    if (!result[key] || (value.at ?? 0) > (result[key].at ?? 0)) result[key] = value;
  }
  return result;
}

/**
 * Merges `remote` into `local`. The result keeps local device settings.
 * Neither input is modified.
 */
export function mergeProgress(localRaw, remoteRaw) {
  const local = normalizeProgress(localRaw);
  const remote = normalizeProgress(remoteRaw);
  const resetAt = Math.max(local.resetAt, remote.resetAt);

  // A copy last changed before the newest reset carries only wiped data.
  const keepLocal = local.updatedAt >= resetAt;
  const keepRemote = remote.updatedAt >= resetAt;
  const base = { ...emptyProgress(), slowSpeech: local.slowSpeech, resetAt };
  const sources = [keepLocal && local, keepRemote && remote].filter(Boolean);

  const merged = sources.reduce((acc, source) => {
    const sessions = { ...acc.sessions };
    for (const [id, entry] of Object.entries(source.sessions)) {
      const current = sessions[id] ?? { completed: {}, bestScores: {}, quizScores: {} };
      sessions[id] = {
        completed: mergeOrMap(current.completed, entry.completed),
        bestScores: mergeMaxMap(current.bestScores, entry.bestScores),
        quizScores: mergeMaxMap(current.quizScores, entry.quizScores),
      };
    }
    return {
      ...acc,
      sessions,
      drafts: mergeByTimestamp(acc.drafts, source.drafts),
      review: mergeByTimestamp(acc.review, source.review),
      tests: mergeTests(acc.tests, source.tests),
      mistakes: mergeByTimestamp(acc.mistakes, source.mistakes),
      customWords: mergeByTimestamp(acc.customWords, source.customWords),
      activeDays: [...new Set([...acc.activeDays, ...source.activeDays])].sort(),
    };
  }, base);

  const newest = [local, remote].filter((s) => s.updatedAt >= resetAt).sort((a, b) => b.updatedAt - a.updatedAt)[0];
  merged.lastSessionId = newest?.lastSessionId ?? null;
  merged.updatedAt = Math.max(local.updatedAt, remote.updatedAt);
  return merged;
}

/** JSON with object keys in sorted order, so equal states serialize identically. */
export function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  if (value && typeof value === 'object') {
    const keys = Object.keys(value).filter((key) => value[key] !== undefined).sort();
    return `{${keys.map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

/** The part of the state that is synced between devices (no device settings). */
export function syncedPart(state) {
  const { slowSpeech, ...rest } = normalizeProgress(state);
  return rest;
}

export function sameProgress(a, b) {
  return stableStringify(syncedPart(a)) === stableStringify(syncedPart(b));
}

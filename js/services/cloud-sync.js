/**
 * Syncs progress across browsers and devices.
 *
 * Where the site runs as a Claude artifact, the platform offers a private
 * per-user document store (`db` + `user` capabilities). Progress is kept in
 * `data/users/<id>/progress`, which only the signed-in user can read or write.
 * Each change in this browser is merged with the cloud copy and written back;
 * changes from other devices arrive live and are merged in.
 *
 * Everywhere else (local server, GitHub Pages, offline file) the site keeps
 * working with browser storage only, and the backup code moves progress.
 */
import { applySyncedProgress, getProgressSnapshot, onProgressSaved } from './progress.js';
import { mergeProgress, sameProgress, stableStringify, syncedPart } from './progress-merge.js';

const WRITE_DELAY_MS = 1500;
const CONNECT_TIMEOUT_MS = 10000;

/** 'local' | 'connecting' | 'synced' | 'saving' | 'offline' */
let status = 'local';
const statusListeners = new Set();
const remoteChangeListeners = new Set();

export const getSyncStatus = () => status;

export function onSyncStatusChange(listener) {
  statusListeners.add(listener);
  return () => statusListeners.delete(listener);
}

/** Called when progress from another device was merged in. */
export function onRemoteProgress(listener) {
  remoteChangeListeners.add(listener);
  return () => remoteChangeListeners.delete(listener);
}

function setStatus(next) {
  if (status === next) return;
  status = next;
  for (const listener of statusListeners) listener(status);
}

/**
 * Starts syncing if the page runs where a cloud store is available.
 * Resolves to true when sync is active.
 */
export async function startCloudSync() {
  if (typeof window.claude?.use !== 'function') return false;
  setStatus('connecting');

  let db;
  let userId;
  try {
    const [dbApi, userApi] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    db = dbApi;
    userId = await userApi?.id();
  } catch {
    db = null;
  }
  if (!db || !userId) {
    setStatus('local');
    return false;
  }

  const ref = db.doc(`data/users/${userId}/progress`);
  let lastWritten = null; // serialized synced state last confirmed in the cloud
  let writing = false;
  let writeAgain = false;
  let writeTimer = null;

  async function writeNow() {
    if (writing) {
      writeAgain = true;
      return;
    }
    const body = stableStringify(syncedPart(getProgressSnapshot()));
    if (body === lastWritten) {
      setStatus('synced');
      return;
    }
    writing = true;
    setStatus('saving');
    try {
      await ref.set({ state: body, savedAt: Date.now() });
      lastWritten = body;
      setStatus('synced');
    } catch (error) {
      setStatus(error?.code === 'revoked' || error?.code === 'invalid_argument' ? 'local' : 'offline');
    } finally {
      writing = false;
      if (writeAgain) {
        writeAgain = false;
        scheduleWrite();
      }
    }
  }

  function scheduleWrite() {
    clearTimeout(writeTimer);
    writeTimer = setTimeout(writeNow, WRITE_DELAY_MS);
  }

  function receive(snapshot) {
    const remoteBody = snapshot.exists ? snapshot.data()?.state : null;
    let remote = null;
    try {
      remote = typeof remoteBody === 'string' ? JSON.parse(remoteBody) : null;
    } catch {
      remote = null;
    }

    const local = getProgressSnapshot();
    const merged = remote ? mergeProgress(local, remote) : local;

    if (remote && !sameProgress(merged, local)) {
      applySyncedProgress(merged);
      for (const listener of remoteChangeListeners) listener();
    }
    if (typeof remoteBody === 'string') lastWritten = remoteBody;
    if (!remote || !sameProgress(merged, remote)) scheduleWrite();
    else setStatus('synced');
  }

  const timeout = setTimeout(() => setStatus('offline'), CONNECT_TIMEOUT_MS);
  ref.onSnapshot(
    (snapshot) => {
      if (snapshot.metadata?.fromCache === false) clearTimeout(timeout);
      receive(snapshot);
    },
    () => {
      clearTimeout(timeout);
      setStatus('offline');
    },
  );

  onProgressSaved(scheduleWrite);
  return true;
}

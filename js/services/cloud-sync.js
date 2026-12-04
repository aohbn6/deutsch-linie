/**
 * Syncs progress across browsers and devices. Two transports:
 *
 *   claude – the site runs as a Claude artifact: a private per-user document
 *            (`db` + `user` capabilities), live updates, no setup.
 *   server – the site runs on its own server (Cloudflare Worker or the local
 *            dev server) that answers /api/health: progress is stored under a
 *            sync key the learner creates once and enters on each device.
 *
 * Without either (GitHub Pages, offline file) progress stays in this browser.
 * Both transports use the same engine: every local change is merged with the
 * remote copy and written back; remote changes are merged in.
 */
import { applySyncedProgress, getProgressSnapshot, onProgressSaved } from './progress.js';
import { mergeProgress, sameProgress, stableStringify, syncedPart } from './progress-merge.js';

const WRITE_DELAY_MS = 1500;
const CONNECT_TIMEOUT_MS = 10000;
const POLL_INTERVAL_MS = 30000;
const PULL_THROTTLE_MS = 5000;
const SYNC_KEY_STORAGE = 'deutsch-linie:sync-key';
const SYNC_KEY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I
const SYNC_KEY_PATTERN = /^[A-Z2-9]{6}(-[A-Z2-9]{6}){3}$/;

/**
 * Status values:
 *   local      – no sync available here
 *   needs-key  – a sync server is available, but no key is set on this device
 *   connecting | synced | saving | offline
 */
let status = 'local';
let transportName = null; // 'claude' | 'server' | null
let serverAvailable = false;
let stopCurrent = () => {};

const statusListeners = new Set();
const remoteChangeListeners = new Set();

export const getSyncStatus = () => status;
export const getSyncTransport = () => transportName;
export const isSyncServerAvailable = () => serverAvailable;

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

/* ---------- sync key ---------- */

export function getSyncKey() {
  try {
    return localStorage.getItem(SYNC_KEY_STORAGE);
  } catch {
    return null;
  }
}

function storeSyncKey(key) {
  try {
    if (key) localStorage.setItem(SYNC_KEY_STORAGE, key);
    else localStorage.removeItem(SYNC_KEY_STORAGE);
  } catch {
    // Without storage the key lasts for this visit only.
  }
}

/** A new random key, e.g. "K7QX2M-P9RT4A-…": 24 characters ≈ 120 bits. */
export function generateSyncKey() {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  const chars = [...bytes].map((byte) => SYNC_KEY_ALPHABET[byte % SYNC_KEY_ALPHABET.length]).join('');
  return chars.match(/.{6}/g).join('-');
}

export function normalizeSyncKey(input) {
  const compact = String(input).toUpperCase().replace(/[^A-Z0-9]/g, '');
  return compact.length === 24 ? compact.match(/.{6}/g).join('-') : null;
}

export function isValidSyncKey(key) {
  return SYNC_KEY_PATTERN.test(key ?? '');
}

/* ---------- transports ---------- */

/** Claude artifact runtime: live document subscription. */
async function connectClaude() {
  if (typeof window.claude?.use !== 'function') return null;
  try {
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    const userId = await user?.id();
    if (!db || !userId) return null;
    const ref = db.doc(`data/users/${userId}/progress`);
    return {
      name: 'claude',
      subscribe(onRemote, onError) {
        return ref.onSnapshot(
          (snapshot) => onRemote(snapshot.exists ? snapshot.data()?.state ?? null : null),
          onError,
        );
      },
      async write(body) {
        await ref.set({ state: body, savedAt: Date.now() });
        return null; // the subscription delivers the result
      },
    };
  } catch {
    return null;
  }
}

async function serverResponds() {
  try {
    const response = await fetch('/api/health', { cache: 'no-store' });
    if (!response.ok) return false;
    return (await response.json())?.ok === true;
  } catch {
    return false;
  }
}

/** Own sync server: pull on start, on focus, on navigation and every 30 s; PUT returns the merged state. */
function connectServer(key) {
  const headers = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };

  async function request(method, body) {
    const response = await fetch('/api/progress', {
      method,
      headers,
      cache: 'no-store',
      body: body === undefined ? undefined : JSON.stringify({ state: body }),
    });
    if (!response.ok) throw Object.assign(new Error(`HTTP ${response.status}`), { status: response.status });
    return (await response.json()).state ?? null;
  }

  return {
    name: 'server',
    subscribe(onRemote, onError) {
      let lastPull = 0;
      const pull = async (force = false) => {
        if (!force && Date.now() - lastPull < PULL_THROTTLE_MS) return;
        lastPull = Date.now();
        try {
          onRemote(await request('GET'));
        } catch (cause) {
          onError(cause);
        }
      };
      const onVisible = () => {
        if (document.visibilityState === 'visible') pull();
      };
      const onNavigate = () => pull();
      const timer = setInterval(() => pull(true), POLL_INTERVAL_MS);
      window.addEventListener('focus', onNavigate);
      window.addEventListener('online', onNavigate);
      window.addEventListener('hashchange', onNavigate);
      document.addEventListener('visibilitychange', onVisible);
      pull(true);
      return () => {
        clearInterval(timer);
        window.removeEventListener('focus', onNavigate);
        window.removeEventListener('online', onNavigate);
        window.removeEventListener('hashchange', onNavigate);
        document.removeEventListener('visibilitychange', onVisible);
      };
    },
    write: (body) => request('PUT', body),
  };
}

/* ---------- engine ---------- */

function runEngine(transport) {
  let lastWritten = null; // serialized synced state known to be stored remotely
  let writing = false;
  let writeAgain = false;
  let writeTimer = null;
  let connected = false;

  function receive(remoteBody) {
    connected = true;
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
    else if (!writing) setStatus('synced');
  }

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
      const result = await transport.write(body);
      lastWritten = body;
      setStatus('synced');
      if (typeof result === 'string') receive(result);
    } catch (cause) {
      setStatus(cause?.code === 'revoked' || cause?.status === 400 || cause?.status === 401 ? 'local' : 'offline');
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

  setStatus('connecting');
  const timeout = setTimeout(() => {
    if (!connected) setStatus('offline');
  }, CONNECT_TIMEOUT_MS);

  const unsubscribe = transport.subscribe(
    (remoteBody) => {
      clearTimeout(timeout);
      receive(remoteBody);
    },
    () => {
      clearTimeout(timeout);
      setStatus('offline');
    },
  );
  const stopListening = onProgressSaved(scheduleWrite);

  return () => {
    clearTimeout(timeout);
    clearTimeout(writeTimer);
    unsubscribe?.();
    stopListening();
  };
}

/* ---------- public control ---------- */

/**
 * Starts syncing with the best transport available here.
 * Resolves to true when sync is active.
 */
export async function startCloudSync() {
  stopCurrent();
  stopCurrent = () => {};

  const claude = await connectClaude();
  if (claude) {
    transportName = 'claude';
    stopCurrent = runEngine(claude);
    return true;
  }

  serverAvailable = await serverResponds();
  const key = getSyncKey();
  if (serverAvailable && isValidSyncKey(key)) {
    transportName = 'server';
    stopCurrent = runEngine(connectServer(key));
    return true;
  }

  transportName = null;
  setStatus(serverAvailable ? 'needs-key' : 'local');
  return false;
}

/** Saves a sync key on this device and connects. Progress here is merged with the cloud copy. */
export async function useSyncKey(input) {
  const key = normalizeSyncKey(input);
  if (!isValidSyncKey(key)) return false;
  storeSyncKey(key);
  await startCloudSync();
  return true;
}

/** Disconnects this device. Progress stays in this browser and in the cloud. */
export async function forgetSyncKey() {
  storeSyncKey(null);
  await startCloudSync();
}

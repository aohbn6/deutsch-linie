/**
 * Progress sync API, independent of where it runs: the Cloudflare Worker
 * (worker/index.js, store = D1) and the local dev server (scripts/serve.js,
 * store = memory) both pass requests to handleApi().
 *
 * Routes
 *   GET /api/health    → { ok: true }
 *   GET /api/progress  → { state: string | null }          (needs sync key)
 *   PUT /api/progress  ← { state: string }  → { state }    (needs sync key)
 *
 * Authentication: `Authorization: Bearer <sync key>`. The key is a random
 * secret generated on the learner's first device. The server only stores a
 * SHA-256 hash of it, so the database never contains the key itself.
 *
 * PUT merges the incoming progress with the stored copy (same rules as in
 * the browser), so two devices writing at the same time never lose data.
 *
 * Store interface: { get(id) → { state, updatedAt } | null, put(id, state, updatedAt) }
 */
import { mergeProgress, stableStringify, syncedPart } from '../js/services/progress-merge.js';

export const SYNC_KEY_PATTERN = /^[A-Z2-9]{6}(-[A-Z2-9]{6}){3}$/;
export const MAX_BODY_BYTES = 256 * 1024;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

const error = (status, message) => json({ error: message }, status);

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Returns the storage id for the request's sync key, or a Response to send instead. */
async function authenticate(request) {
  const header = request.headers.get('Authorization') ?? '';
  const match = /^Bearer (.+)$/.exec(header);
  if (!match) return error(401, 'Missing sync key');
  const key = match[1].trim().toUpperCase();
  if (!SYNC_KEY_PATTERN.test(key)) return error(400, 'Invalid sync key format');
  return sha256Hex(key);
}

async function readBody(request) {
  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) return { tooLarge: true };
  try {
    return { value: JSON.parse(text) };
  } catch {
    return { value: null };
  }
}

function parseState(text) {
  try {
    const value = JSON.parse(text);
    return value && typeof value === 'object' && typeof value.sessions === 'object' ? value : null;
  } catch {
    return null;
  }
}

export async function handleApi(request, store) {
  const { pathname } = new URL(request.url);

  if (pathname === '/api/health' && request.method === 'GET') {
    return json({ ok: true });
  }

  if (pathname !== '/api/progress') return error(404, 'Not found');
  if (!['GET', 'PUT'].includes(request.method)) return error(405, 'Method not allowed');

  const id = await authenticate(request);
  if (id instanceof Response) return id;

  const stored = await store.get(id);

  if (request.method === 'GET') {
    return json({ state: stored?.state ?? null });
  }

  const body = await readBody(request);
  if (body.tooLarge) return error(413, 'Progress too large');
  const incoming = typeof body.value?.state === 'string' ? parseState(body.value.state) : null;
  if (!incoming) return error(400, 'Body must be { "state": "<progress JSON>" }');

  const current = stored ? parseState(stored.state) : null;
  const merged = current ? mergeProgress(current, incoming) : incoming;
  const state = stableStringify(syncedPart(merged));

  if (state !== stored?.state) await store.put(id, state, Date.now());
  return json({ state });
}

/** In-memory store for the local dev server and tests. */
export function createMemoryStore() {
  const rows = new Map();
  return {
    async get(id) {
      return rows.get(id) ?? null;
    },
    async put(id, state, updatedAt) {
      rows.set(id, { state, updatedAt });
    },
    size: () => rows.size,
  };
}

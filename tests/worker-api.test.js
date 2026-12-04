/**
 * Unit tests for the sync API shared by the Cloudflare Worker and the dev server.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createMemoryStore, handleApi } from '../worker/api.js';
import { emptyProgress } from '../js/services/progress-merge.js';

const KEY = 'ABCDEF-GHJKLM-NPQRST-UVWXYZ';

function call(store, method, path, { key = KEY, body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (key) headers.Authorization = `Bearer ${key}`;
  return handleApi(
    new Request(`https://example.test${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) }),
    store,
  );
}

const progressWith = (sessionId, stepId, updatedAt = 1) => ({
  ...emptyProgress(),
  updatedAt,
  sessions: { [sessionId]: { completed: { [stepId]: true }, bestScores: { [stepId]: 100 }, quizScores: {} } },
});

test('health check answers without a key', async () => {
  const response = await call(createMemoryStore(), 'GET', '/api/health', { key: null });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
});

test('progress requires a well-formed sync key', async () => {
  const store = createMemoryStore();
  assert.equal((await call(store, 'GET', '/api/progress', { key: null })).status, 401);
  assert.equal((await call(store, 'GET', '/api/progress', { key: 'short' })).status, 400);
});

test('a new key starts empty, then stores and returns progress', async () => {
  const store = createMemoryStore();
  assert.deepEqual(await (await call(store, 'GET', '/api/progress')).json(), { state: null });

  const put = await call(store, 'PUT', '/api/progress', { body: { state: JSON.stringify(progressWith('a21-1', 'grammar')) } });
  assert.equal(put.status, 200);

  const { state } = await (await call(store, 'GET', '/api/progress')).json();
  assert.equal(JSON.parse(state).sessions['a21-1'].completed.grammar, true);
});

test('writes from two devices are merged, not overwritten', async () => {
  const store = createMemoryStore();
  await call(store, 'PUT', '/api/progress', { body: { state: JSON.stringify(progressWith('a21-1', 'grammar', 1)) } });
  const response = await call(store, 'PUT', '/api/progress', { body: { state: JSON.stringify(progressWith('a21-2', 'vocabulary', 2)) } });

  const merged = JSON.parse((await response.json()).state);
  assert.equal(merged.sessions['a21-1'].completed.grammar, true);
  assert.equal(merged.sessions['a21-2'].completed.vocabulary, true);
});

test('keys are case-insensitive and different keys never share progress', async () => {
  const store = createMemoryStore();
  await call(store, 'PUT', '/api/progress', { body: { state: JSON.stringify(progressWith('a21-1', 'grammar')) } });

  const sameKeyLowercase = await call(store, 'GET', '/api/progress', { key: KEY.toLowerCase() });
  assert.notEqual((await sameKeyLowercase.json()).state, null);

  const otherKey = await call(store, 'GET', '/api/progress', { key: 'ZZZZZZ-YYYYYY-XXXXXX-WWWWWW' });
  assert.equal((await otherKey.json()).state, null);
});

test('the stored id is a hash, never the key itself', async () => {
  const rows = new Map();
  const store = { get: async (id) => rows.get(id) ?? null, put: async (id, state) => rows.set(id, { state }) };
  await call(store, 'PUT', '/api/progress', { body: { state: JSON.stringify(progressWith('a21-1', 'grammar')) } });
  const [id] = rows.keys();
  assert.match(id, /^[0-9a-f]{64}$/);
  assert.ok(!id.includes(KEY));
});

test('invalid and oversized bodies are rejected', async () => {
  const store = createMemoryStore();
  assert.equal((await call(store, 'PUT', '/api/progress', { body: { state: 'not json' } })).status, 400);
  assert.equal((await call(store, 'PUT', '/api/progress', { body: { nothing: true } })).status, 400);
  const huge = 'x'.repeat(300 * 1024);
  assert.equal((await call(store, 'PUT', '/api/progress', { body: { state: huge } })).status, 413);
});

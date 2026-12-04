/**
 * End-to-end test of cross-browser sync. Two separate browser contexts
 * (= two browsers with their own localStorage) share one fake cloud store
 * that imitates the Claude artifact runtime (`window.claude.use('db' | 'user')`).
 */
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { startServer } from '../scripts/serve.js';

const PORT = 8282;
const BASE_URL = `http://localhost:${PORT}/`;

/** Shared cloud documents, kept in Node so both browsers see the same store. */
const cloud = new Map();

/** Installs a fake `window.claude` that talks to the Node-side store. */
function fakeRuntime() {
  const listeners = new Map();
  window.__cloudChanged = (path, body) => {
    for (const next of listeners.get(path) ?? []) {
      next({ exists: true, data: () => body, metadata: { fromCache: false, hasPendingWrites: false } });
    }
  };
  const doc = (path) => ({
    async set(body) {
      await window.cloudSet(path, body);
    },
    onSnapshot(next) {
      if (!listeners.has(path)) listeners.set(path, []);
      listeners.get(path).push(next);
      window.cloudGet(path).then((body) => {
        next({ exists: Boolean(body), data: () => body ?? undefined, metadata: { fromCache: false, hasPendingWrites: false } });
      });
      return () => {};
    },
  });
  window.claude = {
    async use(name) {
      if (name === 'db') return { doc };
      if (name === 'user') return { id: async () => 'user-1' };
      return null;
    },
  };
}

let server;
let browser;
const pages = [];

async function openBrowser() {
  const context = await browser.newContext();
  await context.exposeFunction('cloudGet', (path) => cloud.get(path) ?? null);
  await context.exposeFunction('cloudSet', async (path, body) => {
    cloud.set(path, body);
    for (const other of pages) {
      await other.evaluate(([p, b]) => window.__cloudChanged?.(p, b), [path, body]).catch(() => {});
    }
  });
  await context.addInitScript(fakeRuntime);
  const page = await context.newPage();
  pages.push(page);
  await page.goto(BASE_URL);
  return page;
}

async function masterGrammar(page, sessionId) {
  await page.evaluate((id) => { location.hash = id; }, sessionId);
  await page.waitForSelector('#step-panel h2');
  await page.click('[data-action="open-step"][data-step="grammar"]');
  await page.click('[data-action="grammar-show-solutions"]');
  await page.click('[data-action="grammar-check"]');
}

async function waitForCloud(check) {
  for (let i = 0; i < 100; i += 1) {
    const body = cloud.get('data/users/user-1/progress');
    if (body && check(JSON.parse(body.state))) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('cloud store never reached the expected state');
}

const waitForSynced = (page) =>
  page.waitForSelector('#sync-status[data-status="synced"]', { timeout: 15000 });

before(async () => {
  server = await startServer(PORT);
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  server?.close();
});

test('progress made in one browser appears in another browser', async () => {
  const laptop = await openBrowser();
  const phone = await openBrowser();
  await waitForSynced(laptop);
  await waitForSynced(phone);

  await masterGrammar(laptop, 'a21-1');
  await waitForCloud((state) => state.sessions['a21-1']?.completed.grammar);

  // The phone receives the change live and shows it on the level page.
  await phone.evaluate(() => { location.hash = 'a21'; });
  await phone.waitForFunction(() => document.querySelectorAll('.pips i.is-done').length === 1, null, { timeout: 15000 });

  // Progress made on the phone is merged, not overwritten, on the laptop.
  await masterGrammar(phone, 'a21-2');
  await waitForCloud((state) => state.sessions['a21-2']?.completed.grammar);
  await laptop.evaluate(() => { location.hash = 'a21'; });
  await laptop.waitForFunction(() => document.querySelectorAll('.pips i.is-done').length === 2, null, { timeout: 15000 });

  const stored = JSON.parse(cloud.get('data/users/user-1/progress').state);
  assert.equal(stored.sessions['a21-1'].completed.grammar, true);
  assert.equal(stored.sessions['a21-2'].completed.grammar, true);
});

test('a new browser starts with the cloud progress', async () => {
  const tablet = await openBrowser();
  await waitForSynced(tablet);
  await tablet.evaluate(() => { location.hash = 'fortschritt'; });
  await tablet.waitForSelector('.stats');
  assert.match(await tablet.locator('#sync-status').innerText(), /synchronisiert/);
  await tablet.evaluate(() => { location.hash = 'a21'; });
  await tablet.waitForFunction(() => document.querySelectorAll('.pips i.is-done').length === 2, null, { timeout: 15000 });
});

test('without the Claude runtime the site falls back to this browser only', async () => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(BASE_URL);
  assert.match(await page.locator('#sync-status').innerText(), /nur dieser Browser/);
});

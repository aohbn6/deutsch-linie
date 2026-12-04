/**
 * End-to-end test of sync through the site's own server (as on Cloudflare):
 * a laptop creates a sync key, a phone enters it, and progress flows both ways.
 */
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { startServer } from '../scripts/serve.js';

const PORT = 8383;
const STATIC_PORT = 8384;

let server;
let staticServer;
let browser;

before(async () => {
  server = await startServer(PORT);
  staticServer = await startServer(STATIC_PORT, { api: false });
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  server?.close();
  staticServer?.close();
});

async function openBrowser(port = PORT) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`http://localhost:${port}/`);
  return page;
}

async function goTo(page, hash) {
  await page.evaluate((h) => { location.hash = h; }, hash);
}

async function masterGrammar(page, sessionId) {
  await goTo(page, sessionId);
  await page.waitForSelector('#step-panel h2');
  await page.click('[data-action="open-step"][data-step="grammar"]');
  await page.click('[data-action="grammar-show-solutions"]');
  await page.click('[data-action="grammar-check"]');
}

const doneOnLevelPage = (page, count) =>
  page.waitForFunction((n) => document.querySelectorAll('.pips i.is-done').length === n, count, { timeout: 15000 });

test('a laptop and a phone share progress through a sync key', async () => {
  const laptop = await openBrowser();
  const phone = await openBrowser();

  // Laptop: progress before sync is set up must not be lost.
  await masterGrammar(laptop, 'a21-1');

  // Laptop creates a key.
  await goTo(laptop, 'fortschritt');
  await laptop.waitForSelector('[data-action="sync-create"]');
  await laptop.click('[data-action="sync-create"]');
  await laptop.waitForSelector('#sync-status[data-status="synced"]', { timeout: 15000 });
  await laptop.click('[data-action="sync-key-show"]');
  const key = (await laptop.locator('#sync-key-display').innerText()).trim();
  assert.match(key, /^[A-Z2-9]{6}(-[A-Z2-9]{6}){3}$/);

  // Phone enters the key (lower case, without dashes, as people type it).
  await goTo(phone, 'fortschritt');
  await phone.waitForSelector('#sync-key-input');
  await phone.fill('#sync-key-input', key.replace(/-/g, '').toLowerCase());
  await phone.click('[data-action="sync-connect"]');
  await phone.waitForSelector('#sync-status[data-status="synced"]', { timeout: 15000 });

  await goTo(phone, 'a21');
  await doneOnLevelPage(phone, 1);

  // Phone makes progress; the laptop picks it up when it navigates.
  await masterGrammar(phone, 'a21-2');
  await phone.waitForSelector('#sync-status[data-status="synced"]', { timeout: 15000 });
  await phone.waitForTimeout(2500); // debounced write
  await goTo(laptop, 'a21');
  await laptop.waitForTimeout(500);
  await goTo(laptop, 'a22');
  await laptop.waitForTimeout(5500); // pull throttle
  await goTo(laptop, 'a21');
  await doneOnLevelPage(laptop, 2);
});

test('disconnecting a device keeps its progress', async () => {
  const tablet = await openBrowser();
  await masterGrammar(tablet, 'a21-3');
  await goTo(tablet, 'fortschritt');
  await tablet.click('[data-action="sync-create"]');
  await tablet.waitForSelector('[data-action="sync-disconnect"]');
  await tablet.click('[data-action="sync-disconnect"]');
  await tablet.waitForSelector('#sync-status[data-status="needs-key"]');
  await goTo(tablet, 'a21');
  await doneOnLevelPage(tablet, 1);
});

test('on static hosting without the API, progress stays in the browser', async () => {
  const page = await openBrowser(STATIC_PORT);
  await page.waitForSelector('#sync-status[data-status="local"]');
  await goTo(page, 'fortschritt');
  await page.waitForSelector('#sync-panel');
  assert.equal(await page.locator('[data-action="sync-create"]').count(), 0);
});

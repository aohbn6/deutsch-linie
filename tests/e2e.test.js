/**
 * End-to-end test: opens the site in headless Chromium and clicks through
 * every step, mode, quiz and game of all 48 sessions, failing on any JS error.
 *
 * Usage: npm test   (requires `npx playwright install chromium` once)
 */
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { startServer } from '../scripts/serve.js';
import { SESSIONS } from '../data/index.js';

const PORT = 8181;
const BASE_URL = `http://localhost:${PORT}/`;

let server;
let browser;
let page;
const pageErrors = [];

before(async () => {
  server = await startServer(PORT);
  browser = await chromium.launch();
  page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') pageErrors.push(message.text());
  });
  await page.goto(BASE_URL);
});

after(async () => {
  await browser?.close();
  server?.close();
});

const click = (selector) => page.click(selector);

async function openSession(sessionId) {
  await page.evaluate((id) => { location.hash = id; }, sessionId);
  await page.waitForSelector('#step-panel h2');
}

async function answerQuizToTheEnd() {
  for (let i = 0; i < 12; i += 1) {
    const option = await page.$('[data-action="quiz-answer"]');
    if (!option) return;
    await option.click();
    await click('[data-action="quiz-next"]');
  }
}

test('home page shows all levels and stations', async () => {
  assert.equal(await page.locator('.line').count(), 4);
  assert.equal(await page.locator('.station').count(), SESSIONS.length);
});

test('every session renders all steps, modes, quizzes and games without errors', async () => {
  for (const session of SESSIONS) {
    await openSession(session.id);

    await click('[data-action="set-mode"][data-mode="flashcards"]');
    await click('[data-action="flashcards-flip"]');
    await click('[data-action="flashcards-known"]');

    await click('[data-action="open-step"][data-step="grammar"]');
    await click('[data-action="grammar-check"]');

    await click('[data-action="open-step"][data-step="listening"]');
    await click('[data-action="listening-check"]');
    await click('[data-action="dictation-check"]');

    await click('[data-action="open-step"][data-step="writing"]');
    await page.fill('#writing-text', session.writing.modelText);

    await click('[data-action="open-step"][data-step="dialogue"]');
    await click('[data-action="set-mode"][data-mode="gaps"]');
    await click('[data-action="dialogue-check-gaps"]');
    await click('[data-action="set-mode"][data-mode="role"]');

    await click('[data-action="open-step"][data-step="quiz"]');
    for (const quizId of ['vocabulary', 'grammar', 'mixed']) {
      await click(`[data-action="set-mode"][data-mode="${quizId}"]`);
      await answerQuizToTheEnd();
    }

    await click('[data-action="open-step"][data-step="games"]');
    for (const gameId of ['memory', 'articles', 'scramble', 'sentence', 'dictation']) {
      await click(`[data-action="set-mode"][data-mode="${gameId}"]`);
      assert.ok(await page.locator('#game-stage').innerHTML(), `${session.id}: ${gameId} stage is empty`);
    }
  }
  assert.deepEqual(pageErrors, []);
});

test('writing checklist is fully ticked by the model text', async () => {
  await openSession(SESSIONS[0].id);
  await click('[data-action="open-step"][data-step="writing"]');
  await page.fill('#writing-text', SESSIONS[0].writing.modelText);
  const open = await page.locator('.checklist li:not(.is-done)').count();
  assert.equal(open, 0);
});

async function resetProgress() {
  await page.evaluate(() => localStorage.clear());
  await page.goto(BASE_URL);
}

test('a step is only ticked when the mastery score is reached', async () => {
  await resetProgress();
  await openSession('a21-1');
  await click('[data-action="open-step"][data-step="grammar"]');
  await click('[data-action="grammar-check"]');
  assert.equal(await page.locator('#step-nav button.is-done').count(), 0, 'empty answers must not pass');

  await click('[data-action="grammar-show-solutions"]');
  await click('[data-action="grammar-check"]');
  assert.equal(await page.locator('#step-nav button.is-done[data-step="grammar"]').count(), 1);
});

test('progress is saved and shown on the level page', async () => {
  await page.evaluate(() => { location.hash = 'a21'; });
  await page.waitForSelector('.station-row');
  assert.equal(await page.locator('.pips i.is-done').count(), 1);
});

test('words not known go to the review queue and can be reviewed on the dashboard', async () => {
  await openSession('a21-2');
  await click('[data-action="set-mode"][data-mode="flashcards"]');
  for (let i = 0; i < 3; i += 1) await click('[data-action="flashcards-again"]');

  await page.evaluate(() => { location.hash = 'fortschritt'; });
  await page.waitForSelector('.review-card');
  assert.match(await page.locator('.review-card').innerText(), /3 Wörter sind heute fällig/);

  await click('[data-action="review-start"]');
  for (let i = 0; i < 3; i += 1) await click('#review-area [data-action="flashcards-known"]');
  await page.waitForSelector('.review-card');
  assert.match(await page.locator('.review-card').innerText(), /Heute ist nichts fällig/);
  assert.match(await page.locator('.boxes').innerText(), /3\s*Box 2/);
});

test('dashboard recommends the first unfinished session', async () => {
  await page.evaluate(() => { location.hash = 'fortschritt'; });
  await page.waitForSelector('.next-card');
  assert.match(await page.locator('.next-card h3').innerText(), /A2\.1 · 1 Mein Alltag/);
});

test('progress backup code restores the progress', async () => {
  await page.evaluate(() => { location.hash = 'fortschritt'; });
  await page.waitForSelector('.backup');
  await page.click('.backup summary');
  await click('[data-action="backup-export"]');
  const code = await page.inputValue('#backup-code');

  await resetProgress();
  await page.evaluate(() => { location.hash = 'fortschritt'; });
  await page.waitForSelector('.backup');
  await page.click('.backup summary');
  await page.fill('#backup-code', code);
  await click('[data-action="backup-import"]');
  await page.waitForSelector('.boxes');
  assert.match(await page.locator('.boxes').innerText(), /3\s*Box 2/);
});

test('vocabulary trainer filters by search text', async () => {
  await page.evaluate(() => { location.hash = 'wortschatz'; });
  await page.fill('#bank-search', 'Wecker');
  assert.equal(await page.locator('.bank-row').count(), 1);
});

test('session page shows three learning objectives and its prerequisites', async () => {
  await openSession('b11-3');
  assert.equal(await page.locator('.objectives li').count(), 3);
  assert.match(await page.locator('.objectives-meta').innerText(), /Baut auf/);
});

test('receptive sessions are marked in the grammar step', async () => {
  await openSession('b12-4');
  await click('[data-action="open-step"][data-step="grammar"]');
  assert.equal(await page.locator('.receptive-note').count(), 1);
});

test('curriculum page lists every grammar strand', async () => {
  const { STRANDS } = await import('../data/curriculum.js');
  await page.evaluate(() => { location.hash = 'lehrplan'; });
  await page.waitForSelector('.strand');
  assert.equal(await page.locator('.strand').count(), STRANDS.length);
});

test('grammar index opens the grammar step of a session', async () => {
  await page.evaluate(() => { location.hash = 'grammatik'; });
  await click('[data-action="open-grammar"][data-session="b12-4"]');
  await page.waitForSelector('#step-panel h2');
  assert.match(await page.locator('#step-panel h2').first().innerText(), /Konjunktiv I/);
});

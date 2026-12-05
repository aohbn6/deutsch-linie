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
  const { LEVEL_ORDER } = await import('../js/config.js');
  assert.equal(await page.locator('.line').count(), LEVEL_ORDER.length);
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

    await click('[data-action="open-step"][data-step="reading"]');
    assert.equal(await page.locator('.reading-text').count(), 1, `${session.id}: reading text missing`);
    await click('[data-action="reading-check"]');

    await click('[data-action="open-step"][data-step="speaking"]');
    assert.ok(await page.locator('.repeat-line').count() >= 4, `${session.id}: too few repeat lines`);
    await click('[data-action="speaking-toggle-model"]');
    await click('[data-action="speaking-submit"]');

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
  assert.match(await page.locator('.review-card').innerText(), /Heute fällig: 3 Wörter und 0 Grammatikaufgaben/);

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

/* ---------- reading, speaking, grammar review and Modultest ---------- */

/** Options are shuffled on screen, so the right one is found by its exact text. */
async function answerCorrectly(group, questions) {
  for (const [index, question] of questions.entries()) {
    const buttons = page.locator(`[data-action="choice-select"][data-group="${group}"][data-question="${index}"]`);
    const texts = (await buttons.allInnerTexts()).map((text) => text.trim());
    await buttons.nth(texts.indexOf(question.options[question.answer])).click();
  }
}

test('reading step is mastered with correct answers', async () => {
  await resetProgress();
  const session = SESSIONS.find((s) => s.id === 'b11-4');
  await openSession(session.id);
  await click('[data-action="open-step"][data-step="reading"]');
  await answerCorrectly('reading', session.reading.questions);
  await click('[data-action="reading-check"]');
  assert.equal(await page.locator('#step-nav button.is-done[data-step="reading"]').count(), 1);
});

test('speaking step works without speech recognition (self-rating) and is mastered', async () => {
  const context = await browser.newContext();
  await context.addInitScript(() => {
    delete window.SpeechRecognition;
    delete window.webkitSpeechRecognition;
  });
  const isolated = await context.newPage();
  await isolated.goto(`${BASE_URL}#a22-10`);
  await isolated.click('[data-action="open-step"][data-step="speaking"]');
  assert.equal(await isolated.locator('[data-action="speaking-repeat"]').count(), 0);
  for (const button of await isolated.locator('[data-action="speaking-rate"][data-score="1"]').all()) await button.click();
  for (const box of await isolated.locator('.self-check input').all()) await box.check();
  await isolated.click('[data-action="speaking-submit"]');
  assert.equal(await isolated.locator('#step-nav button.is-done[data-step="speaking"]').count(), 1);
  await context.close();
});

test('wrong grammar answers go to the review and can be practised on the dashboard', async () => {
  await resetProgress();
  await openSession('a22-10');
  await click('[data-action="open-step"][data-step="grammar"]');
  await page.fill('[data-exercise="0"]', 'falsch');
  await click('[data-action="grammar-check"]');

  await page.evaluate(() => { location.hash = 'fortschritt'; });
  await page.waitForSelector('.review-card');
  assert.match(await page.locator('.review-card').innerText(), /0 Wörter und 1 Grammatikaufgaben/);

  await click('[data-action="review-grammar-start"]');
  const session = SESSIONS.find((s) => s.id === 'a22-10');
  await page.fill('[data-review-gap="0"]', session.grammar.exercises[0].answers[0]);
  await click('[data-action="review-grammar-check"]');
  await click('[data-action="review-grammar-close"]');
  await page.waitForSelector('.review-card');
  assert.match(await page.locator('.review-card').innerText(), /Heute ist nichts fällig/);
  assert.match(await page.locator('.boxes').innerText(), /1\s*Box 2/);
});

test('Modultest has four parts, scores a submission and shows the result on the level page', async () => {
  await resetProgress();
  await page.evaluate(() => { location.hash = 'a21-test'; });
  await page.waitForSelector('.test-part');
  assert.equal(await page.locator('.test-part').count(), 4);
  assert.equal(await page.locator('[data-test-gap]').count(), 12);
  await click('[data-action="test-submit"]');
  assert.match(await page.locator('#test-result').innerText(), /noch nicht bestanden/);

  await page.evaluate(() => { location.hash = 'a21'; });
  await page.waitForSelector('.station-test');
  assert.match(await page.locator('.station-test').innerText(), /Bestes Ergebnis 0 %/);
  assert.deepEqual(pageErrors, []);
});

test('dashboard recommends the Modultest once every session of a level is mastered', async () => {
  const { STEPS } = await import('../js/config.js');
  const a21 = SESSIONS.filter((s) => s.level === 'a21').map((s) => s.id);
  await page.evaluate(({ ids, steps }) => {
    const sessions = {};
    for (const id of ids) {
      sessions[id] = { completed: Object.fromEntries(steps.map((step) => [step, true])), bestScores: {}, quizScores: {} };
    }
    localStorage.setItem('deutsch-linie:progress:v2', JSON.stringify({ sessions, updatedAt: Date.now() }));
  }, { ids: a21, steps: STEPS.map((step) => step.id) });
  await page.goto(BASE_URL);
  await page.reload();
  await page.evaluate(() => { location.hash = 'fortschritt'; });
  await page.waitForSelector('.next-card');
  assert.match(await page.locator('.next-card h3').innerText(), /Modultest A2\.1/);
});

test('saved progress is loaded again after a full page reload', async () => {
  await resetProgress();
  await openSession('a21-1');
  await click('[data-action="open-step"][data-step="grammar"]');
  await click('[data-action="grammar-show-solutions"]');
  await click('[data-action="grammar-check"]');
  await page.reload();
  await page.waitForSelector('#step-nav button');
  assert.equal(await page.locator('#step-nav button.is-done[data-step="grammar"]').count(), 1);
  assert.deepEqual(pageErrors, []);
});

/* ---------- writing feedback ---------- */

test('Fehler prüfen marks LanguageTool issues and applies a suggestion', async () => {
  await resetProgress();
  const text = 'Ich habe ein Kaffe getrinkt.';
  let requestBody = '';
  await page.route('https://api.languagetool.org/v2/check', async (route) => {
    requestBody = route.request().postData() ?? '';
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ matches: [
        { offset: 13, length: 5, message: 'Meinten Sie „Kaffee“?', replacements: [{ value: 'Kaffee' }],
          rule: { issueType: 'uncategorized', category: { id: 'CONFUSED_WORDS' } } },
        { offset: 19, length: 8, message: 'Möglicher Tippfehler.', replacements: [{ value: 'getrunken' }],
          rule: { issueType: 'misspelling', category: { id: 'TYPOS' } } },
      ] }),
    });
  });
  await openSession('a21-1');
  await click('[data-action="open-step"][data-step="writing"]');
  await page.fill('#writing-text', text);
  await click('[data-action="writing-proofread"]');
  await page.waitForSelector('.proofread-issues');

  assert.match(decodeURIComponent(requestBody.replace(/\+/g, ' ')), /language=de-DE/);
  assert.equal(await page.locator('.lt-mark').count(), 2);
  await click('[data-action="writing-apply"][data-value="Kaffee"]');
  await click('[data-action="writing-apply"][data-value="getrunken"]');
  assert.equal(await page.inputValue('#writing-text'), 'Ich habe ein Kaffee getrunken.');
  await page.unroute('https://api.languagetool.org/v2/check');
  assert.deepEqual(pageErrors, []);
});

test('Für Claude kopieren puts the text with the task on the clipboard', async () => {
  const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const isolated = await context.newPage();
  await isolated.goto(`${BASE_URL}#b11-3`);
  await isolated.click('[data-action="open-step"][data-step="writing"]');
  await isolated.fill('#writing-text', 'Gestern habe ich eine Falschmeldung gelesen.');
  await isolated.click('[data-action="writing-copy-claude"]');
  await isolated.waitForSelector('#proofread-result a[href="https://claude.ai/new"]');
  const copied = await isolated.evaluate(() => navigator.clipboard.readText());
  assert.match(copied, /Goethe-Zertifikat B1/);
  assert.match(copied, /Gestern habe ich eine Falschmeldung gelesen\./);
  await context.close();
});

/* ---------- Fehlerheft, verbs, own words, Beruf ---------- */

test('Claude corrections pasted on the Fehlerheft page are saved, grouped and practised', async () => {
  await resetProgress();
  await page.evaluate(() => { location.hash = 'fehlerheft'; });
  await page.waitForSelector('#correction-paste');
  await page.fill('#correction-paste', [
    'ich habe gefahren → ich bin gefahren | Perfekt: haben/sein | Bewegung mit sein',
    'mit der Bus → mit dem Bus | Artikel & Kasus | mit + Dativ',
  ].join('\n'));
  await click('[data-action="correction-import"]');
  await page.waitForSelector('.mistake-list li');
  assert.equal(await page.locator('.mistake-list li').count(), 2);
  assert.equal(await page.locator('.pattern-row').count(), 2);

  await click('[data-action="mistake-practice"]');
  const prompts = await page.locator('#mistake-practice .exercise .hint').allInnerTexts();
  for (const [index, prompt] of prompts.entries()) {
    await page.fill(`[data-mistake-answer="${index}"]`, prompt.includes('gefahren') ? 'ich bin gefahren' : 'mit dem Bus');
  }
  await click('[data-action="mistake-check"]');
  assert.match(await page.locator('#mistake-practice-done').innerText(), /2 \/ 2 richtig/);
});

test('applying a LanguageTool suggestion saves the mistake to the Fehlerheft', async () => {
  await resetProgress();
  await page.route('https://api.languagetool.org/v2/check', (route) => route.fulfill({
    status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' },
    body: JSON.stringify({ matches: [{ offset: 13, length: 5, message: 'Meinten Sie „Kaffee“?', replacements: [{ value: 'Kaffee' }],
      rule: { id: 'CONFUSION_RULE', issueType: 'misspelling', category: { id: 'TYPOS' } } }] }),
  }));
  await openSession('a21-1');
  await click('[data-action="open-step"][data-step="writing"]');
  await page.fill('#writing-text', 'Ich habe ein Kaffe getrunken.');
  await click('[data-action="writing-proofread"]');
  await click('[data-action="writing-apply"][data-value="Kaffee"]');
  await page.unroute('https://api.languagetool.org/v2/check');
  await page.evaluate(() => { location.hash = 'fehlerheft'; });
  await page.waitForSelector('.mistake-list li');
  assert.match(await page.locator('.mistake-list').innerText(), /Kaffe\s*→\s*Kaffee/);
});

test('a strong-verb round marks verbs and moves correct ones up a box', async () => {
  const { getVerb } = await import('../data/verbs.js');
  await resetProgress();
  await page.evaluate(() => { location.hash = 'verben'; });
  await click('[data-action="verbs-start"]');
  const names = await page.locator('.verb-head b').allInnerTexts();
  assert.equal(names.length, 10);
  for (const [index, name] of names.entries()) {
    const verb = getVerb(name);
    await page.fill(`[data-verb-past="${index}"]`, verb.past.split(' / ')[0]);
    await page.fill(`[data-verb-perfect="${index}"]`, index === 0 ? 'falsch' : verb.perfect.split(' / ')[0]);
  }
  await click('[data-action="verbs-check"]');
  assert.match(await page.locator('#verb-round-done').innerText(), /9 \/ 10 richtig/);
  assert.match(await page.locator('#verb-stats').innerText(), /10\s*in Arbeit/);
});

test('own words are added to the trainer, the review and the Anki export', async () => {
  await resetProgress();
  await page.evaluate(() => { location.hash = 'wortschatz'; });
  await page.click('.own-word summary');
  await page.fill('#own-word', 'die Schraube');
  await page.fill('#own-forms', 'die Schrauben');
  await page.fill('#own-english', 'screw');
  await click('[data-action="bank-add-own"]');
  await page.selectOption('[data-input-action="bank-level"]', 'own');
  assert.equal(await page.locator('.bank-row').count(), 1);

  const [download] = await Promise.all([page.waitForEvent('download'), click('[data-action="bank-export-anki"]')]);
  const { readFile } = await import('node:fs/promises');
  const file = await readFile(await download.path(), 'utf8');
  assert.match(file, /^#separator:Tab/);
  assert.match(file, /die Schraube<br><small>die Schrauben<\/small>\tscrew/);
  await page.selectOption('[data-input-action="bank-level"]', 'all');

  await page.evaluate(() => { location.hash = 'fortschritt'; });
  await page.waitForSelector('.review-card');
  assert.match(await page.locator('.review-card').innerText(), /Heute fällig: 1 Wörter/);
});

test('the Beruf line has its own level page, Modultest and a parallel recommendation', async () => {
  await resetProgress();
  await page.evaluate(() => { location.hash = 'beruf'; });
  await page.waitForSelector('.station-row');
  assert.equal(await page.locator('.station-row:not(.station-test)').count(), 10);
  await page.evaluate(() => { location.hash = 'fortschritt'; });
  await page.waitForSelector('.next-card');
  assert.match(await page.locator('.next-card').innerText(), /A2\.1 · 1[\s\S]*Parallel: Beruf · 1 Stellenanzeigen verstehen/);
  assert.deepEqual(pageErrors, []);
});

/* ---------- Alltagsdeutsch ---------- */

test('Alltagsdeutsch: situations, spoken/textbook dialogue, quiz and saving a phrase', async () => {
  const { SITUATIONS } = await import('../data/everyday.js');
  await resetProgress();
  await page.evaluate(() => { location.hash = 'alltag'; });
  await page.waitForSelector('.phrase');
  assert.equal(await page.locator('.practice-tabs a.is-active').innerText(), 'Alltagsdeutsch');
  assert.equal(await page.locator('#main-nav a.is-active').innerText(), 'Üben');

  await click('[data-action="everyday-situation"][data-id="bairisch"]');
  const bavarian = SITUATIONS.find((s) => s.id === 'bairisch');
  assert.equal(await page.locator('.phrase').count(), bavarian.phrases.length);
  assert.match(await page.locator('.dialogue').innerText(), /a Mass und a Brezn/);
  await click('[data-action="everyday-mode"][data-mode="standard"]');
  assert.match(await page.locator('.dialogue').innerText(), /einen Liter Bier und eine Brezel/);

  await click('[data-action="everyday-quiz"]');
  const questions = await page.locator('#everyday-quiz-area .question-card').count();
  assert.equal(questions, 6);
  for (let index = 0; index < questions; index += 1) {
    const prompt = await page.locator('#everyday-quiz-area .question-card p').nth(index).innerText();
    const spoken = prompt.match(/„(.+)“/)[1];
    const meaning = bavarian.phrases.find((phrase) => phrase.spoken === spoken).meaning;
    const buttons = page.locator(`[data-group="everyday-quiz"][data-question="${index}"]`);
    const texts = (await buttons.allInnerTexts()).map((text) => text.trim());
    await buttons.nth(texts.indexOf(meaning)).click();
  }
  await click('[data-action="everyday-quiz-check"]');
  assert.match(await page.locator('#everyday-quiz-score').innerText(), /6 \/ 6 richtig/);

  await click('[data-action="everyday-save"][data-index="0"]');
  assert.match(await page.locator('[data-action="everyday-save"][data-index="0"]').innerText(), /gemerkt/);
  await page.evaluate(() => { location.hash = 'wortschatz'; });
  await page.waitForSelector('.bank-row');
  await page.selectOption('[data-input-action="bank-level"]', 'own');
  assert.match(await page.locator('.bank-row').first().innerText(), /Servus!/);
  await page.selectOption('[data-input-action="bank-level"]', 'all');

  await page.evaluate(() => { location.hash = 'alltag'; });
  await click('[data-action="everyday-situation"][data-id="grammatik"]');
  assert.ok(await page.locator('.spoken-card').count() >= 8);
  assert.deepEqual(pageErrors, []);
});

/* ---------- Satzbau ---------- */

test('Satzbau: build sentences with tiles, wrong order is marked, a full round is scored', async () => {
  const { getPattern } = await import('../data/word-order.js');
  const { tilesOf, plainSentence } = await import('../js/utils/word-order.js');
  const pattern = getPattern('verb2');
  await resetProgress();
  await page.evaluate(() => { location.hash = 'satzbau'; });
  await page.waitForSelector('.wo-pattern');
  assert.equal(await page.locator('.wo-pattern').count(), 10);
  await click('[data-action="satzbau-open"][data-id="verb2"]');

  for (let round = 0; round < pattern.sentences.length; round += 1) {
    const english = (await page.locator('.wo-english').innerText()).trim();
    const sentence = pattern.sentences.find((item) => item.en === english);
    const tiles = tilesOf(sentence.de);
    // First sentence: swap the first two words to provoke an order mistake.
    const order = round === 0 ? [tiles[1], tiles[0], ...tiles.slice(2)] : tiles;
    for (const word of order) {
      await page.locator('.wo-bank .wo-tile').filter({ hasText: new RegExp(`^${word}$`) }).first().click();
    }
    await click('[data-action="satzbau-check"]');
    const feedback = await page.locator('.wo-feedback').innerText();
    if (round === 0) {
      assert.match(feedback, /Reihenfolge stimmt noch nicht/);
      assert.ok(await page.locator('.wo-off').count() >= 1);
    } else {
      assert.match(feedback, /Richtig/);
    }
    assert.ok(feedback.includes(plainSentence(sentence.de)));
    await click('[data-action="satzbau-next"]');
  }
  assert.match(await page.locator('.wo-summary h3').innerText(), /7 \/ 8 richtig · 88 %/);
  await click('[data-action="satzbau-overview"]');
  assert.match(await page.locator('.wo-pattern.is-done').first().innerText(), /88 %/);
  assert.equal(await page.locator('#main-nav a.is-active').innerText(), 'Üben');
  assert.deepEqual(pageErrors, []);
});

test('Satzbau: a typed answer is checked with Enter', async () => {
  const { getPattern } = await import('../data/word-order.js');
  const { plainSentence } = await import('../js/utils/word-order.js');
  const pattern = getPattern('nicht');
  await page.evaluate(() => { location.hash = 'satzbau'; });
  await page.waitForSelector('#satzbau-panel');
  if (await page.locator('[data-action="satzbau-overview"]').count()) await click('[data-action="satzbau-overview"]');
  await click('[data-action="satzbau-open"][data-id="nicht"]');
  const english = (await page.locator('.wo-english').innerText()).trim();
  const sentence = pattern.sentences.find((item) => item.en === english);
  await click('[data-action="satzbau-type"]');
  await page.fill('#satzbau-typed', plainSentence(sentence.de));
  await page.press('#satzbau-typed', 'Enter');
  assert.match(await page.locator('.wo-feedback').innerText(), /Richtig/);
});

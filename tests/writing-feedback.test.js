/**
 * Unit tests for the writing feedback helpers (no browser, no network).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toIssues } from '../js/services/text-check.js';
import { buildCorrectionPrompt } from '../js/services/claude-prompt.js';
import { getSession } from '../data/index.js';

test('LanguageTool matches become sorted issues with at most three suggestions', () => {
  const issues = toIssues({
    matches: [
      { offset: 20, length: 5, message: 'Tippfehler', replacements: [{ value: 'a' }, { value: 'b' }, { value: 'c' }, { value: 'd' }],
        rule: { issueType: 'misspelling', category: { id: 'TYPOS' } } },
      { offset: 3, length: 4, message: 'Grammatik', replacements: [], rule: { issueType: 'grammar', category: { id: 'GRAMMAR' } } },
      { offset: 10, length: 2, message: 'Stil', replacements: [], rule: { issueType: 'style', category: { id: 'STYLE' } } },
    ],
  });
  assert.deepEqual(issues.map((issue) => [issue.offset, issue.kind]), [[3, 'grammar'], [10, 'style'], [20, 'spelling']]);
  assert.deepEqual(issues[2].replacements, ['a', 'b', 'c']);
  assert.deepEqual(toIssues({}), []);
});

test('the Claude prompt carries level, exam part, task, points and the text', () => {
  const session = getSession('b11-3');
  const prompt = buildCorrectionPrompt(session, '  Mein Text über Medien.  ');
  assert.match(prompt, /Goethe-Zertifikat B1/);
  assert.match(prompt, /Level: B1\.1/);
  assert.ok(prompt.includes(session.examFocus));
  assert.ok(prompt.includes(session.writing.task));
  for (const point of session.writing.points) assert.ok(prompt.includes(`- ${point}`));
  assert.ok(prompt.includes('"""\nMein Text über Medien.\n"""'));
  assert.match(buildCorrectionPrompt(getSession('a21-1'), 'x'), /Goethe-Zertifikat A2/);
});

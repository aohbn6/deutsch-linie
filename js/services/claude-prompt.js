/**
 * Builds a ready-to-paste request for detailed feedback from Claude (claude.ai):
 * the learner's text together with the task, level and exam criteria.
 * Pure function; tested in Node.
 */
import { LEVELS } from '../config.js';
import { CATEGORY_IDS } from './mistake-categories.js';

export const CLAUDE_URL = 'https://claude.ai/new';

/**
 * @param {object} session  a course session (uses level, grammarTopic, examFocus, writing)
 * @param {string} text     the learner's text
 */
export function buildCorrectionPrompt(session, text) {
  const level = LEVELS[session.level];
  const exam = session.level.startsWith('a') ? 'A2' : 'B1';
  const { task, points, wordRange } = session.writing;
  const role = level.parallel
    ? 'You are my German teacher and an experienced HR manager at a German engineering company. Please correct my text as if it were a real application or work e-mail.'
    : `You are an examiner for the Goethe-Zertifikat ${exam} and my German teacher. Please correct my text.`;

  return `${role}

Level: ${level.name} (CEFR ${level.cefrBand})
Exam part: ${session.examFocus}
Task: ${task}
Points to cover:
${points.map((point) => `- ${point}`).join('\n')}
Target length: ${wordRange.min}–${wordRange.max} words
Grammar focus of this lesson: ${session.grammarTopic}

Please:
1. List every mistake, one per line, exactly in this format, so I can paste the list into my mistake notebook:
   original → correction | category | short explanation in English
   Use one of these categories: ${CATEGORY_IDS.join(', ')}.
2. Give the fully corrected text.
3. Say which task points are covered and which are missing.
4. ${level.parallel
    ? 'Say how a German employer would perceive the text (tone, clarity, professionalism) and what would make it more convincing.'
    : 'Rate the text with the Goethe criteria (Erfüllung, Kohärenz, Wortschatz, Strukturen) and say whether it would pass.'}
5. Give two concrete tips for my next text, especially about ${session.grammarTopic}.

My text:
"""
${text.trim()}
"""`;
}

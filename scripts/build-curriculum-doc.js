/**
 * Generates docs/CURRICULUM.md from the course data, so the document can never
 * drift from what the site teaches. CI fails if the committed file is outdated.
 *
 * Usage: npm run docs
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { LEVELS, LEVEL_ORDER, STEPS } from '../js/config.js';
import { getSession, getSessionsByLevel, SESSIONS } from '../data/index.js';
import { STRANDS, prerequisitesOf } from '../data/curriculum.js';

const OUTPUT = fileURLToPath(new URL('../docs/CURRICULUM.md', import.meta.url));

const STEP_PURPOSE = {
  vocabulary: 'Pre-teach the key words of the topic so the input is understandable.',
  listening: 'Meet the topic and the new grammar in a meaningful text (input before output).',
  reading: 'Read an exam-style text (Goethe Lesen part) and answer comprehension questions.',
  grammar: 'Make the form explicit: rule, paradigm, examples, controlled practice.',
  dialogue: 'Use the language in a model interaction: gap-fill, then role-play.',
  speaking: 'Repeat model sentences (checked by speech recognition), then record an exam-style speaking task.',
  writing: 'Produce a free text for a real purpose, with a checklist and a model text.',
  quiz: 'Check vocabulary, grammar and comprehension; review mistakes.',
  games: 'Consolidate vocabulary, gender and word order through retrieval practice.',
};

const label = (session) => `${LEVELS[session.level].name}·${session.number}`;
const focusLabel = (session) => (session.grammarFocus === 'receptive' ? ' (rezeptiv)' : '');

function levelTable() {
  const rows = LEVEL_ORDER.map((id) => {
    const level = LEVELS[id];
    return `| ${level.name} | ${level.cefrBand} | ${level.title} | ${level.canDo.join('; ')} |`;
  });
  return ['| Stufe | GER | Titel | Kernziele |', '|---|---|---|---|', ...rows].join('\n');
}

function cycleTable() {
  const rows = STEPS.map((step, index) => `| ${index + 1} | ${step.label} | ${step.phase} | ${STEP_PURPOSE[step.id]} |`);
  return ['| # | Teil | Phase | Funktion |', '|---|---|---|---|', ...rows].join('\n');
}

function levelSection(levelId) {
  const level = LEVELS[levelId];
  const sessions = getSessionsByLevel(levelId);

  const overview = [
    '| # | Station | Grammatik | GER | Themenbereich | Prüfungsbezug |',
    '|---|---|---|---|---|---|',
    ...sessions.map((s) =>
      `| ${s.number}${s.checkpoint ? ' ★' : ''} | ${s.title} | ${s.grammarTopic} | ${s.cefr}${focusLabel(s)} | ${s.domain} | ${s.examFocus.replace(/^Goethe /, '')} |`),
  ].join('\n');

  const details = sessions.map((s) => {
    const prerequisites = prerequisitesOf(s.id).map((id) => label(getSession(id)));
    return [
      `#### ${label(s)} ${s.title}${s.checkpoint ? ' (Modulabschluss)' : ''}`,
      '',
      ...s.objectives.map((objective) => `- ${objective}`),
      '',
      `Baut auf: ${prerequisites.length ? prerequisites.join(', ') : '— (Einstieg in den Strang)'}`,
    ].join('\n');
  });

  return [`### ${level.name} · ${level.title} (GER ${level.cefrBand})`, '', level.description, '', overview, '', ...details.flatMap((d) => [d, ''])].join('\n');
}

function strandSection() {
  return STRANDS.map((strand) => {
    const steps = strand.sessions.map((id) => {
      const session = getSession(id);
      return `${label(session)} ${session.grammarTopic}${focusLabel(session)}`;
    });
    return `- **${strand.title}:** ${steps.join(' → ')}`;
  }).join('\n');
}

function cefrDistribution() {
  const counts = {};
  for (const session of SESSIONS) counts[session.cefr] = (counts[session.cefr] ?? 0) + 1;
  return Object.entries(counts).map(([cefr, count]) => `${cefr}: ${count}`).join(' · ');
}

const document = `# Lehrplan · Deutsch Linie A2.1 → B1.2

> Generated from the course data by \`npm run docs\`. Do not edit by hand.

## 1 Grundsätze

1. **GER-Ausrichtung.** The course covers CEFR levels A2 and B1, each split into two half-levels (A2.1, A2.2, B1.1, B1.2) of 12 sessions.
2. **Kann-Beschreibungen.** Every session states three learning objectives as can-do statements ("Ich kann …").
3. **Spiralprogression.** Each grammar area is introduced once and revisited later at a higher level (see section 5). Every session names the sessions it builds on.
4. **Input vor Output.** Each session runs through the same nine-part cycle, from pre-taught vocabulary and comprehension (listening and reading) to free production (speaking and writing) and review (section 3).
5. **Produktiv und rezeptiv.** Structures marked *rezeptiv* go beyond B1; learners should recognise and understand them, while the exercises are optional extension.
6. **Prüfungsbezug.** Every writing or speaking task is modelled on a part of the Goethe/ÖSD A2 or B1 exam. The last session of each level is a checkpoint (★ Modulabschluss), followed by a Modultest: a mock exam with vocabulary, grammar, reading and listening drawn from all twelve sessions (pass mark 60 %, as in the Goethe exams).

Placement of grammar topics: ${cefrDistribution()}.

## 2 Niveaustufen

${levelTable()}

## 3 Aufbau jeder Station

${cycleTable()}

## 4 Stationen und Lernziele

${LEVEL_ORDER.map(levelSection).join('\n')}
## 5 Grammatik-Stränge (Progression)

${strandSection()}

## 6 Einordnung und Bezugsrahmen

The CEFR labels describe where a structure usually sits in the DaF progression. Borderline structures are labelled *A2/B1* or *B1/B2*; structures beyond B1 are marked *rezeptiv*. Reference frameworks:

- Council of Europe: *Common European Framework of Reference for Languages* (2001) and *Companion Volume* (2020).
- Goethe-Institut: *Goethe-Zertifikat A2 – Prüfungsziele, Testbeschreibung* (2016) and the A2 word list.
- Goethe-Institut / ÖSD: *Zertifikat B1 – Prüfungsziele, Testbeschreibung* (2013) and the B1 word list (2016).
- Glaboniat, M. et al.: *Profile deutsch* (Langenscheidt), lexical and grammatical inventories by level.
`;

await writeFile(OUTPUT, document);
console.log('✓ docs/CURRICULUM.md');

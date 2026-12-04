import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { admissionTopics } from '@/components/math/admission/registry';
import { InlineMarkdown, LessonMarkdown } from '@/components/math/admission/lesson/LessonMarkdown';
import { szazalekTopic } from '@/components/math/admission/topics/05-szazalekszamitas';
import {
  ALL_EXAM_TYPES,
  hasContent,
  isForLevel,
  type AdmissionSubtopicContent,
  type ExamType,
  type LessonBlock,
  type PracticeQuestion,
  type PracticeQuizSet,
} from '@/components/math/admission/types';
import catalog from '@/data/admissionSearchCatalog.json';

const ROOT = resolve(__dirname, '../..');
const TOPIC_DIR = resolve(ROOT, 'src/components/math/admission/topics/05-szazalekszamitas');

const QUIZ_FILE_BY_LEVEL: Record<ExamType, string> = {
  '8-osztaly': 'quiz/negyedik.tsx',
  '6-osztaly': 'quiz/hatodik.tsx',
  '9-osztaly': 'quiz/nyolcadik.tsx',
};

interface SubtopicSpec {
  number: string;
  folder: string;
  id: string;
  title: string;
  shortTitle: string;
  allowedLevels: ExamType[];
  explicitLevelsField?: ExamType[];
  quizPrefixes: Partial<Record<ExamType, string>>;
}

const SUBTOPICS_5_1_TO_5_6: SubtopicSpec[] = [
  {
    number: '5.1',
    folder: '01-aranyossag',
    id: 'a-szaz-aranyossag',
    title: 'Egyenes és fordított arányosság',
    shortTitle: 'Egyenes és fordított arányosság',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    quizPrefixes: { '8-osztaly': 'ars4-', '6-osztaly': 'ars6-', '9-osztaly': 'ars8-' },
  },
  {
    number: '5.2',
    folder: '02-arany-aranyos-osztas',
    id: 'a-szaz-arany',
    title: 'Arány, arányos osztás',
    shortTitle: 'Arány, arányos osztás',
    allowedLevels: ['6-osztaly', '9-osztaly'],
    explicitLevelsField: ['6-osztaly', '9-osztaly'],
    quizPrefixes: { '6-osztaly': 'arany6-', '9-osztaly': 'arany8-' },
  },
  {
    number: '5.3',
    folder: '03-meretarany',
    id: 'a-szaz-meretarany',
    title: 'Méretarány, térkép',
    shortTitle: 'Méretarány, térkép',
    allowedLevels: ['6-osztaly', '9-osztaly'],
    explicitLevelsField: ['6-osztaly', '9-osztaly'],
    quizPrefixes: { '6-osztaly': 'meret6-', '9-osztaly': 'meret8-' },
  },
  {
    number: '5.4',
    folder: '04-szazalek-alapok',
    id: 'a-szaz-alapok',
    title: 'A százalék: százalékérték, alap, százalékláb',
    shortTitle: 'A százalék alapjai',
    allowedLevels: ['6-osztaly', '9-osztaly'],
    explicitLevelsField: ['6-osztaly', '9-osztaly'],
    quizPrefixes: { '6-osztaly': 'szalap6-', '9-osztaly': 'szalap8-' },
  },
  {
    number: '5.5',
    folder: '05-szazalekos-valtozas',
    id: 'a-szaz-valtozas',
    title: 'Százalékos változás: növekedés, csökkenés, akció',
    shortTitle: 'Százalékos változás',
    allowedLevels: ['6-osztaly', '9-osztaly'],
    explicitLevelsField: ['6-osztaly', '9-osztaly'],
    quizPrefixes: { '6-osztaly': 'szvalt6-', '9-osztaly': 'szvalt8-' },
  },
  {
    number: '5.6',
    folder: '06-tobblepeses-szazalek',
    id: 'a-szaz-tobblepeses',
    title: 'Többlépéses százalékos feladatok',
    shortTitle: 'Többlépéses százalékos feladatok',
    allowedLevels: ['9-osztaly'],
    explicitLevelsField: ['9-osztaly'],
    quizPrefixes: { '9-osztaly': 'sztobb8-' },
  },
];

const figureModules = import.meta.glob<Record<string, unknown>>(
  '../components/math/admission/topics/05-szazalekszamitas/*/figures.tsx',
  { eager: true },
);

function assertValidSvg(node: ReactNode, context: string) {
  expect(isValidElement(node), `${context}: figure nem érvényes React elem`).toBe(true);
  const html = renderToStaticMarkup(node as ReactElement);
  expect(html, `${context}: renderelt ábra nem tartalmaz <svg elemet`).toMatch(/<svg[\s>]/);
  expect(html, `${context}: renderelt ábra nem tartalmaz </svg> zárótagot`).toContain('</svg>');
}

function collectMarkdownStringsFromBlocks(blocks: LessonBlock[]): { label: string; text: string }[] {
  const out: { label: string; text: string }[] = [];
  blocks.forEach((b, idx) => {
    const prefix = `block[${idx}] (${b.type})`;
    switch (b.type) {
      case 'exam-focus':
        out.push({ label: `${prefix}.body`, text: b.body });
        b.typicalTasks?.forEach((t, ti) => out.push({ label: `${prefix}.typicalTasks[${ti}]`, text: t }));
        break;
      case 'text':
      case 'tip':
      case 'link':
        out.push({ label: `${prefix}.body`, text: b.body });
        break;
      case 'definition':
      case 'rule':
        out.push({ label: `${prefix}.body`, text: b.body });
        break;
      case 'figure':
        if (b.caption) out.push({ label: `${prefix}.caption`, text: b.caption });
        break;
      case 'example':
        out.push({ label: `${prefix}.problem`, text: b.problem });
        out.push({ label: `${prefix}.answer`, text: b.answer });
        b.steps.forEach((s, si) => out.push({ label: `${prefix}.steps[${si}]`, text: s.text }));
        break;
      case 'exam-task':
        out.push({ label: `${prefix}.problem`, text: b.problem });
        out.push({ label: `${prefix}.answer`, text: b.answer });
        b.steps.forEach((s, si) => out.push({ label: `${prefix}.steps[${si}]`, text: s.text }));
        b.scoring?.forEach((sc, sci) => out.push({ label: `${prefix}.scoring[${sci}]`, text: sc }));
        break;
      case 'mistake':
        out.push({ label: `${prefix}.wrong`, text: b.wrong });
        out.push({ label: `${prefix}.why`, text: b.why });
        out.push({ label: `${prefix}.right`, text: b.right });
        break;
      case 'check':
        b.questions.forEach((q, qi) => {
          out.push({ label: `${prefix}.q[${qi}].question`, text: q.question });
          out.push({ label: `${prefix}.q[${qi}].feedback`, text: q.feedback });
          q.options.forEach((o, oi) => out.push({ label: `${prefix}.q[${qi}].opt[${oi}]`, text: o }));
        });
        break;
      case 'summary':
        b.items.forEach((it, ii) => out.push({ label: `${prefix}.items[${ii}]`, text: it }));
        break;
      case 'section':
        break;
    }
  });
  return out;
}

function countUnescapedPipes(line: string): number {
  return (line.match(/(?<!\\)\|/g) ?? []).length;
}

function assertCleanGfmTables(md: string, context: string) {
  const lines = md.split(/\r?\n/);
  const sepRe = /^\s*\|(?:\s*:?-+:?\s*\|)+\s*$/;

  for (let i = 1; i < lines.length; i++) {
    const sepLine = lines[i].trim();
    if (!sepRe.test(sepLine)) continue;
    const headerLine = lines[i - 1].trim();
    if (!headerLine.startsWith('|')) continue;

    const expectedPipes = countUnescapedPipes(sepLine);
    expect(expectedPipes, `${context}: érvénytelen GFM táblázat elválasztó sor (${sepLine})`).toBeGreaterThanOrEqual(2);

    const tableRows: { lineNo: number; text: string }[] = [{ lineNo: i, text: headerLine }];
    for (let j = i + 1; j < lines.length; j++) {
      const row = lines[j].trim();
      if (!row.startsWith('|')) break;
      tableRows.push({ lineNo: j + 1, text: row });
    }

    for (const row of tableRows) {
      const actualPipes = countUnescapedPipes(row.text);
      expect(
        actualPipes,
        `${context} (${row.lineNo}. sor): nyers, nem escape-elt '|' karakter a GFM táblázatban (várt oszlophatárolók: ${expectedPipes}, kapott: ${actualPipes}): ${row.text}`,
      ).toBe(expectedPipes);
      expect(
        row.text,
        `${context} (${row.lineNo}. sor): nyers '|−' vagy '|-' a GFM táblázatsorban (használj '\\lvert ... \\rvert'-ot vagy '\\|'-t): ${row.text}`,
      ).not.toMatch(/(?<!\\)\|[−-]/);
    }
  }
}

function assertNoKatexError(html: string, context: string) {
  expect(html, `${context}: KaTeX renderelési hiba (.katex-error) található a HTML kimenetben`).not.toContain('katex-error');
}

function assertCleanLessonBlocksMarkdown(blocks: LessonBlock[], fileLabel: string) {
  blocks.forEach((b, idx) => {
    if ('title' in b && typeof b.title === 'string') {
      expect(
        b.title,
        `${fileLabel}#block[${idx}] (${b.type}).title nyers '$' jelet tartalmaz (sima szövegként jelenik meg, nem KaTeX-ként): "${b.title}"`,
      ).not.toContain('$');
    }
    if (b.type === 'definition') {
      expect(
        b.term,
        `${fileLabel}#block[${idx}] (definition).term nyers '$' jelet tartalmaz (sima szövegként jelenik meg, nem KaTeX-ként): "${b.term}"`,
      ).not.toContain('$');
    }
  });

  for (const md of collectMarkdownStringsFromBlocks(blocks)) {
    assertCleanGfmTables(md.text, `${fileLabel}:${md.label}`);
    const html = renderToStaticMarkup(createElement(LessonMarkdown, null, md.text));
    assertNoKatexError(html, `${fileLabel}:${md.label}`);
  }
}

function collectAllQuestionIdsFromSubtopic(sub: AdmissionSubtopicContent): { source: string; id: string }[] {
  const ids: { source: string; id: string }[] = [];
  if (sub.practiceQuiz) {
    for (const [level, quiz] of Object.entries(sub.practiceQuiz)) {
      if (!quiz) continue;
      for (const diff of ['easy', 'medium', 'hard'] as const) {
        for (const q of quiz[diff]) {
          ids.push({ source: `${sub.id}/${level}/${diff}`, id: q.id });
        }
      }
    }
  }
  const legacyLists: [string, { id: string }[] | undefined][] = [
    ['quiz9th', sub.quiz9th],
    ['quiz6th', sub.quiz6th],
    ['quiz8th', sub.quiz8th],
    ['quizEasy', sub.quizEasy],
    ['quizMedium', sub.quizMedium],
    ['quizHard', sub.quizHard],
  ];
  for (const [name, list] of legacyLists) {
    if (!list) continue;
    for (const q of list) ids.push({ source: `${sub.id}/${name}`, id: q.id });
  }
  return ids;
}

function collectVisibleTextForLevel(blocks: LessonBlock[], exam: ExamType): { label: string; text: string }[] {
  const out: { label: string; text: string }[] = [];
  blocks.forEach((b, idx) => {
    if (!isForLevel(b.levels, exam)) return;
    const prefix = `block[${idx}] (${b.type})`;
    if ('title' in b && typeof b.title === 'string') {
      out.push({ label: `${prefix}.title`, text: b.title });
    }
    if (b.type === 'definition') {
      out.push({ label: `${prefix}.term`, text: b.term });
    }
    if (b.type === 'check') {
      b.questions.forEach((q, qi) => {
        if (!isForLevel(q.levels, exam)) return;
        out.push({ label: `${prefix}.q[${qi}].question`, text: q.question });
        out.push({ label: `${prefix}.q[${qi}].feedback`, text: q.feedback });
        q.options.forEach((o, oi) => out.push({ label: `${prefix}.q[${qi}].opt[${oi}]`, text: o }));
      });
      return;
    }
    out.push(...collectMarkdownStringsFromBlocks([b]).map((item) => ({ label: `${prefix}:${item.label}`, text: item.text })));
  });
  return out;
}

function collectQuizTextStrings(quiz: PracticeQuizSet, labelPrefix: string): { label: string; text: string }[] {
  const out: { label: string; text: string }[] = [];
  for (const diff of ['easy', 'medium', 'hard'] as const) {
    for (const q of quiz[diff]) {
      out.push({ label: `${labelPrefix}/${diff}/${q.id}.question`, text: q.question });
      out.push({ label: `${labelPrefix}/${diff}/${q.id}.explanation`, text: q.explanation });
      out.push({ label: `${labelPrefix}/${diff}/${q.id}.questionTypeBadge`, text: q.questionTypeBadge });
      q.options.forEach((o, oi) => out.push({ label: `${labelPrefix}/${diff}/${q.id}.opt[${oi}]`, text: o }));
    }
  }
  quiz.cheatSheets?.forEach((sheet, si) => {
    out.push({ label: `${labelPrefix}/cheatSheets[${si}].title`, text: sheet.title });
    sheet.items.forEach((it, ii) => out.push({ label: `${labelPrefix}/cheatSheets[${si}].items[${ii}]`, text: it }));
  });
  return out;
}

function findQuizQuestionById(id: string): PracticeQuestion | undefined {
  for (const sub of szazalekTopic.subtopics) {
    if (!sub.practiceQuiz) continue;
    for (const quiz of Object.values(sub.practiceQuiz)) {
      if (!quiz) continue;
      for (const diff of ['easy', 'medium', 'hard'] as const) {
        const found = quiz[diff].find((q) => q.id === id);
        if (found) return found;
      }
    }
  }
  return undefined;
}

describe('5. Arányosság és százalékszámítás (5.1–5.6) – témakör teljesség és integráció', () => {
  it('mind a 6 altéma aktív, és egyik 5.1–5.6 altémán sincs comingSoon: true', () => {
    expect(szazalekTopic.id).toBe('a-szazalek');
    expect(szazalekTopic.subtopics).toHaveLength(6);
    expect(szazalekTopic.subtopics.map((s) => s.id)).toEqual(SUBTOPICS_5_1_TO_5_6.map((s) => s.id));

    for (const sub of szazalekTopic.subtopics) {
      expect(sub.comingSoon, `${sub.id} még comingSoon!`).not.toBe(true);
      expect(hasContent(sub), `${sub.id} hasContent(sub) === false`).toBe(true);
    }
  });

  it('a README.md és az admissionSearchCatalog.json is frissítve van az 5.1–5.6 altémákra', () => {
    const readme = readFileSync(resolve(TOPIC_DIR, 'README.md'), 'utf8');
    for (const spec of SUBTOPICS_5_1_TO_5_6) {
      const rowMatch = readme.match(new RegExp(`\\|\\s*${spec.number.replace('.', '\\.')}\\s*\\|[^\\n]+`));
      expect(rowMatch, `README.md nem tartalmazza a ${spec.number} sort`).toBeTruthy();
      expect(rowMatch![0], `README.md ${spec.number} sora még 'hamarosan'`).toContain('kész');
      expect(rowMatch![0], `README.md ${spec.number} sora még 'hamarosan'`).not.toContain('hamarosan');
    }

    const topic5Catalog = catalog.find((t) => t.id === 'a-szazalek');
    expect(topic5Catalog).toBeDefined();
    expect(topic5Catalog!.subtopics).toHaveLength(6);
    for (const entry of topic5Catalog!.subtopics) {
      expect(entry.comingSoon, `admissionSearchCatalog.json: ${entry.id} még comingSoon: true`).toBe(false);
    }
  });

  it('az 5. témakör összes kvízkérdés-azonosítója egyedi témakörön belül és az összes többi felvételi témakörhöz képest is', () => {
    const seenInTopic5 = new Map<string, string>();
    const otherTopicIds = new Map<string, string>();
    const duplicates: string[] = [];

    for (const topic of admissionTopics) {
      if (topic.id === szazalekTopic.id) continue;
      for (const sub of topic.subtopics) {
        for (const item of collectAllQuestionIdsFromSubtopic(sub)) {
          if (!otherTopicIds.has(item.id)) {
            otherTopicIds.set(item.id, `${topic.id}/${item.source}`);
          }
        }
      }
    }

    for (const sub of szazalekTopic.subtopics) {
      for (const item of collectAllQuestionIdsFromSubtopic(sub)) {
        const prevInTopic5 = seenInTopic5.get(item.id);
        if (prevInTopic5) {
          duplicates.push(`${item.id}: ${prevInTopic5} vs ${item.source}`);
        } else {
          seenInTopic5.set(item.id, item.source);
        }
        const collisionInOther = otherTopicIds.get(item.id);
        if (collisionInOther) {
          duplicates.push(`${item.id}: ${item.source} vs ${collisionInOther}`);
        }
      }
    }

    expect(duplicates, `Ütköző kvíz-azonosítók az 5. témakörben: ${duplicates.join('; ')}`).toEqual([]);
  });
});

describe.each(SUBTOPICS_5_1_TO_5_6)('$number $title ($folder) – elfogadási ellenőrzés', (spec) => {
  const sub = szazalekTopic.subtopics.find((s) => s.id === spec.id)!;
  const subDir = resolve(TOPIC_DIR, spec.folder);

  it('metaadatok, levels, requirements* és fájlszerkezet pontosak', () => {
    expect(sub, `${spec.id} hiányzik a szazalekTopic.subtopics tömbből`).toBeDefined();
    expect(sub.title).toBe(spec.title);
    expect(sub.shortTitle).toBe(spec.shortTitle);
    expect(sub.level).toBe(0);
    expect(sub.comingSoon).toBeUndefined();

    if (spec.explicitLevelsField) {
      expect(sub.levels).toEqual(spec.explicitLevelsField);
    } else {
      expect(sub.levels).toBeUndefined();
    }

    if (spec.allowedLevels.includes('8-osztaly')) {
      expect(sub.requirements8th.trim().length).toBeGreaterThan(0);
    } else {
      expect(sub.requirements8th).toBe('');
    }
    if (spec.allowedLevels.includes('6-osztaly')) {
      expect(sub.requirements6th.trim().length).toBeGreaterThan(0);
    } else {
      expect(sub.requirements6th).toBe('');
    }
    if (spec.allowedLevels.includes('9-osztaly')) {
      expect(sub.requirements9th.trim().length).toBeGreaterThan(0);
    } else {
      expect(sub.requirements9th).toBe('');
    }

    expect(sub.lesson9th).toBeUndefined();
    expect(sub.lesson6th).toBeUndefined();
    expect(sub.lesson8th).toBeUndefined();
    expect(sub.quiz9th).toBeUndefined();
    expect(sub.quiz6th).toBeUndefined();
    expect(sub.quiz8th).toBeUndefined();
    expect(sub.quizEasy).toBeUndefined();
    expect(sub.quizMedium).toBeUndefined();
    expect(sub.quizHard).toBeUndefined();

    for (const baseFile of ['index.ts', 'figures.tsx', 'theory.tsx', 'examples.tsx']) {
      expect(existsSync(resolve(subDir, baseFile)), `${spec.folder}/${baseFile} hiányzik`).toBe(true);
    }

    for (const exam of ALL_EXAM_TYPES) {
      const quizRel = QUIZ_FILE_BY_LEVEL[exam];
      const quizPath = resolve(subDir, quizRel);
      if (spec.allowedLevels.includes(exam)) {
        expect(existsSync(quizPath), `${spec.folder}/${quizRel} hiányzik`).toBe(true);
      } else {
        expect(existsSync(quizPath), `${spec.folder}/${quizRel} nem létezhet ezen az altémán`).toBe(false);
      }
    }

    expect(sub.practiceQuiz).toBeDefined();
    expect(Object.keys(sub.practiceQuiz!).sort()).toEqual([...spec.allowedLevels].sort());
  });

  it('figures.tsx SVG-komponenseket exportál és minden beágyazott ábra érvényes <svg>-t renderel', () => {
    const modKey = Object.keys(figureModules).find((k) => k.endsWith(`/${spec.folder}/figures.tsx`));
    expect(modKey, `${spec.folder}/figures.tsx nem található a modulok között`).toBeDefined();
    const figMod = figureModules[modKey!];
    const exportedComponents = Object.values(figMod).filter((v) => typeof v === 'function');
    expect(exportedComponents.length, `${spec.folder}/figures.tsx legalább 3 ábrakomponenst exportáljon`).toBeGreaterThanOrEqual(3);

    const figuresToRender: { label: string; node: ReactNode }[] = [];

    sub.lesson?.forEach((b, idx) => {
      if (b.type === 'figure') {
        figuresToRender.push({ label: `${spec.folder}/theory.tsx#block[${idx}]`, node: b.figure });
      }
    });

    sub.workedExamples?.forEach((b, idx) => {
      if (b.type === 'figure') {
        figuresToRender.push({ label: `${spec.folder}/examples.tsx#block[${idx}]`, node: b.figure });
      } else if (b.type === 'example' || b.type === 'exam-task') {
        if (b.figure) {
          figuresToRender.push({ label: `${spec.folder}/examples.tsx#${b.type}[${idx}].figure`, node: b.figure });
        }
        b.steps.forEach((s, si) => {
          if (s.figure) {
            figuresToRender.push({ label: `${spec.folder}/examples.tsx#${b.type}[${idx}].steps[${si}]`, node: s.figure });
          }
        });
      }
    });

    expect(figuresToRender.length, `${spec.folder}: legalább 3 ábra jelenjen meg a tananyagban és példákban`).toBeGreaterThanOrEqual(3);
    for (const item of figuresToRender) {
      assertValidSvg(item.node, item.label);
    }

    if (sub.practiceQuiz) {
      for (const [level, quiz] of Object.entries(sub.practiceQuiz)) {
        if (!quiz) continue;
        for (const diff of ['easy', 'medium', 'hard'] as const) {
          quiz[diff].forEach((q) => {
            if (q.figure !== undefined) {
              assertValidSvg(q.figure, `${spec.folder}/${level}/${q.id}`);
            }
          });
        }
      }
    }
  });

  it('theory.tsx szerkezeti invariánsok és GFM táblázatok tisztasága', () => {
    expect(sub.lesson, `${spec.folder}: lesson hiányzik`).toBeDefined();
    const lesson = sub.lesson!;
    expect(lesson.length).toBeGreaterThan(0);

    for (const exam of spec.allowedLevels) {
      const visible = lesson.filter((b) => isForLevel(b.levels, exam));
      const sections = visible.filter((b) => b.type === 'section');
      const summaries = visible.filter((b): b is Extract<LessonBlock, { type: 'summary' }> => b.type === 'summary');
      const checks = visible.filter((b): b is Extract<LessonBlock, { type: 'check' }> => b.type === 'check');
      const figures = visible.filter((b) => b.type === 'figure');

      expect(sections.length, `${spec.folder}/${exam}: legalább 3 látható section blokk kell`).toBeGreaterThanOrEqual(3);
      expect(summaries.length, `${spec.folder}/${exam}: legalább 1 látható summary blokk kell`).toBeGreaterThanOrEqual(1);
      for (const s of summaries) {
        expect(s.items.length, `${spec.folder}/${exam}: üres summary.items`).toBeGreaterThanOrEqual(1);
      }

      expect(checks.length, `${spec.folder}/${exam}: legalább 1 látható check blokk kell`).toBeGreaterThanOrEqual(1);
      const visibleCheckQuestions = checks.flatMap((c) => c.questions.filter((q) => isForLevel(q.levels, exam)));
      expect(visibleCheckQuestions.length, `${spec.folder}/${exam}: legalább 1 látható check kérdés kell`).toBeGreaterThanOrEqual(1);
      for (const q of visibleCheckQuestions) {
        expect(q.question.trim().length).toBeGreaterThan(0);
        expect(q.feedback.trim().length).toBeGreaterThan(0);
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(q.options.length);
      }

      expect(figures.length, `${spec.folder}/${exam}: legalább 1 látható figure blokk kell a theory.tsx-ben`).toBeGreaterThanOrEqual(1);
    }

    assertCleanLessonBlocksMarkdown(lesson, `${spec.folder}/theory.tsx`);
  });

  it('examples.tsx szerkezeti invariánsok: exam-focus, 1/2/3 nehézség, basedOn és exam-task pontösszeg', () => {
    expect(sub.workedExamples, `${spec.folder}: workedExamples hiányzik`).toBeDefined();
    const examples = sub.workedExamples!;
    const lesson = sub.lesson!;
    expect(examples.length).toBeGreaterThan(0);

    for (const exam of spec.allowedLevels) {
      const visibleTheorySections = new Set(
        lesson
          .filter((b): b is Extract<LessonBlock, { type: 'section' }> => b.type === 'section' && isForLevel(b.levels, exam))
          .map((b) => b.title),
      );

      const visible = examples.filter((b) => isForLevel(b.levels, exam));
      const focuses = visible.filter((b): b is Extract<LessonBlock, { type: 'exam-focus' }> => b.type === 'exam-focus');
      expect(focuses.length, `${spec.folder}/${exam}: hiányzik az exam-focus blokk`).toBeGreaterThanOrEqual(1);
      for (const f of focuses) {
        expect(f.body.trim().length).toBeGreaterThan(0);
      }

      const exBlocks = visible.filter((b): b is Extract<LessonBlock, { type: 'example' }> => b.type === 'example');
      for (const diff of [1, 2, 3] as const) {
        expect(
          exBlocks.some((e) => e.difficulty === diff),
          `${spec.folder}/${exam}: hiányzik a(z) ${diff} nehézségű example`,
        ).toBe(true);
      }

      for (const ex of exBlocks) {
        expect(ex.basedOn, `${spec.folder}/${exam}/${ex.title}: hiányzó basedOn`).toBeDefined();
        expect(
          visibleTheorySections.has(ex.basedOn!),
          `${spec.folder}/${exam}/${ex.title}: basedOn="${ex.basedOn}" nem egyezik egyetlen látható theory section címmel sem (${[...visibleTheorySections].join(', ')})`,
        ).toBe(true);
        expect(ex.steps.length).toBeGreaterThanOrEqual(1);
        expect(ex.answer.trim().length).toBeGreaterThan(0);
      }

      const examTasks = visible.filter((b): b is Extract<LessonBlock, { type: 'exam-task' }> => b.type === 'exam-task');
      expect(examTasks.length, `${spec.folder}/${exam}: legalább 1 exam-task blokk kell`).toBeGreaterThanOrEqual(1);
      for (const task of examTasks) {
        expect(task.points).toBeGreaterThan(0);
        expect(task.scoring, `${spec.folder}/${exam}/${task.title}: hiányzó scoring`).toBeDefined();
        expect(task.scoring!.length).toBeGreaterThan(0);
        const sum = task.scoring!.reduce((acc, line) => {
          const m = line.match(/(\d+)\s*pont/i);
          expect(m, `${spec.folder}/${exam}/${task.title}: nem értelmezhető pontszám a scoring sorban: "${line}"`).toBeTruthy();
          return acc + Number(m![1]);
        }, 0);
        expect(sum, `${spec.folder}/${exam}/${task.title}: scoring összeg (${sum}) != points (${task.points})`).toBe(task.points);
      }
    }

    assertCleanLessonBlocksMarkdown(examples, `${spec.folder}/examples.tsx`);
  });

  it('practiceQuiz minden engedélyezett szinten 10+10+10 kérdést, 4 egyedi opciót és >=3 egyedi cheatSheet-et tartalmaz', () => {
    for (const exam of spec.allowedLevels) {
      const quiz: PracticeQuizSet | undefined = sub.practiceQuiz?.[exam];
      expect(quiz, `${spec.folder}/${exam}: hiányzik a practiceQuiz`).toBeDefined();
      const expectedPrefix = spec.quizPrefixes[exam]!;

      for (const diff of ['easy', 'medium', 'hard'] as const) {
        const list: PracticeQuestion[] = quiz![diff];
        expect(list, `${spec.folder}/${exam}/${diff}: pontosan 10 kérdés kell`).toHaveLength(10);

        for (const q of list) {
          expect(q.id.startsWith(expectedPrefix), `${spec.folder}/${exam}/${diff}: hibás ID előtag (${q.id}, várt: ${expectedPrefix})`).toBe(true);
          expect(q.question.trim().length).toBeGreaterThan(0);
          expect(q.explanation.trim().length).toBeGreaterThan(0);
          expect(q.questionTypeBadge.trim().length).toBeGreaterThan(0);
          expect(
            q.questionTypeBadge,
            `${spec.folder}/${exam}/${q.id}.questionTypeBadge nyers '$' jelet tartalmaz: "${q.questionTypeBadge}"`,
          ).not.toContain('$');

          expect(q.options, `${q.id}: pontosan 4 válaszlehetőség kell`).toHaveLength(4);
          for (const opt of q.options) {
            expect(opt.trim().length, `${q.id}: üres válaszopció`).toBeGreaterThan(0);
            assertCleanGfmTables(opt, `${spec.folder}/${exam}/${q.id}.option`);
            assertNoKatexError(
              renderToStaticMarkup(createElement(InlineMarkdown, null, opt)),
              `${spec.folder}/${exam}/${q.id}.option`,
            );
          }
          expect(new Set(q.options).size, `${q.id}: a 4 válaszlehetőségnek különbözőnek kell lennie`).toBe(4);
          expect(Number.isInteger(q.correctAnswer), `${q.id}: correctAnswer nem egész`).toBe(true);
          expect(q.correctAnswer, `${q.id}: correctAnswer 0..3 között legyen`).toBeGreaterThanOrEqual(0);
          expect(q.correctAnswer, `${q.id}: correctAnswer 0..3 között legyen`).toBeLessThanOrEqual(3);

          assertCleanGfmTables(q.question, `${spec.folder}/${exam}/${q.id}.question`);
          assertNoKatexError(
            renderToStaticMarkup(createElement(InlineMarkdown, null, q.question)),
            `${spec.folder}/${exam}/${q.id}.question`,
          );
          assertCleanGfmTables(q.explanation, `${spec.folder}/${exam}/${q.id}.explanation`);
          assertNoKatexError(
            renderToStaticMarkup(createElement(InlineMarkdown, null, q.explanation)),
            `${spec.folder}/${exam}/${q.id}.explanation`,
          );
        }
      }

      expect(quiz!.cheatSheets, `${spec.folder}/${exam}: cheatSheets hiányzik`).toBeDefined();
      expect(quiz!.cheatSheets!.length, `${spec.folder}/${exam}: legalább 3 cheatSheet kártya kell`).toBeGreaterThanOrEqual(3);
      const titles = quiz!.cheatSheets!.map((c) => c.title);
      expect(new Set(titles).size, `${spec.folder}/${exam}: ismétlődő cheatSheet címek`).toBe(titles.length);
      for (const sheet of quiz!.cheatSheets!) {
        expect(sheet.title.trim().length).toBeGreaterThan(0);
        expect(
          sheet.title,
          `${spec.folder}/${exam}/cheatSheet(${sheet.title}).title nyers '$' jelet tartalmaz: "${sheet.title}"`,
        ).not.toContain('$');
        expect(sheet.items.length).toBeGreaterThanOrEqual(1);
        for (const item of sheet.items) {
          expect(item.trim().length).toBeGreaterThan(0);
          assertCleanGfmTables(item, `${spec.folder}/${exam}/cheatSheet(${sheet.title})`);
          assertNoKatexError(
            renderToStaticMarkup(createElement(InlineMarkdown, null, item)),
            `${spec.folder}/${exam}/cheatSheet(${sheet.title})`,
          );
        }
      }
    }
  });

  it('altémán belüli évfolyamok között nincs duplikált kvízkérdés-szöveg', () => {
    const seen = new Map<string, string>();
    const duplicates: string[] = [];

    for (const exam of spec.allowedLevels) {
      const quiz = sub.practiceQuiz?.[exam];
      if (!quiz) continue;
      for (const diff of ['easy', 'medium', 'hard'] as const) {
        for (const q of quiz[diff]) {
          const normalized = q.question.trim();
          const location = `${exam}/${diff}/${q.id}`;
          const prev = seen.get(normalized);
          if (prev) {
            duplicates.push(`${prev} vs ${location}: "${normalized}"`);
          } else {
            seen.set(normalized, location);
          }
        }
      }
    }

    expect(duplicates, `${spec.folder}: ismétlődő kérdésszöveg az altémán belül: ${duplicates.join('; ')}`).toEqual([]);
  });
});

function extractSvgText(html: string): string {
  const ariaLabels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]);
  const textContent = html.replace(/<[^>]+>/g, ' ');
  return [...ariaLabels, textContent].join(' ').replace(/\s+/g, ' ').trim();
}

describe('5. témakör – regressziós ellenőrzések (kvízábra-szivárgás és évfolyam-elszigetelés)', () => {
  it.each([
    { id: 'meret6-e-2', forbidden: ['100 000', '100000', '1000 m'] },
    { id: 'meret8-m-4', forbidden: ['8 m', '6 m', '48'] },
    { id: 'szalap8-e-6', forbidden: ['P : (p / 100)', 'P : (p/100)'] },
    { id: 'sztobb8-m-5', forbidden: ['6000', '6400', '1600', '400 Ft'] },
  ])('a $id kvízkérdés SVG-ábrája nem szivárogtatja ki a választ', ({ id, forbidden }) => {
    const q = findQuizQuestionById(id);
    expect(q, `${id} kvízkérdés nem található`).toBeDefined();
    if (q!.figure !== undefined) {
      const html = renderToStaticMarkup(q!.figure as ReactElement);
      const visibleText = extractSvgText(html);
      for (const token of forbidden) {
        expect(visibleText, `${id}: a renderelt SVG szöveg nem tartalmazhatja a(z) "${token}" szöveget`).not.toContain(token);
      }
    }
  });

  it('5.1 (8-osztaly): a 4. osztályos tananyag, példatár és kvíz nem említ fordított arányosságot vagy grafikont', () => {
    const sub = szazalekTopic.subtopics.find((s) => s.id === 'a-szaz-aranyossag')!;
    expect(sub).toBeDefined();
    const forbiddenTerms = ['fordított', 'hiperbola', 'grafikon', 'koordináta'];
    const entries = [
      ...collectVisibleTextForLevel(sub.lesson ?? [], '8-osztaly').map((e) => ({ ...e, label: `theory/${e.label}` })),
      ...collectVisibleTextForLevel(sub.workedExamples ?? [], '8-osztaly').map((e) => ({ ...e, label: `examples/${e.label}` })),
      ...(sub.practiceQuiz?.['8-osztaly'] ? collectQuizTextStrings(sub.practiceQuiz['8-osztaly'], 'quiz/negyedik') : []),
    ];

    const violations: string[] = [];
    for (const entry of entries) {
      const lower = entry.text.toLowerCase();
      for (const term of forbiddenTerms) {
        if (lower.includes(term)) {
          violations.push(`${entry.label} tartalmazza: "${term}"`);
        }
      }
    }

    expect(violations, `5.1 (8-osztaly) tiltott fogalmak: ${violations.join('; ')}`).toEqual([]);
  });

  it.each(['a-szaz-arany', 'a-szaz-meretarany', 'a-szaz-alapok', 'a-szaz-valtozas'])(
    '%s (6-osztaly): a 6. osztályos tananyag és példatár nem említ csak 8.-os fogalmakat',
    (subId) => {
      const sub = szazalekTopic.subtopics.find((s) => s.id === subId)!;
      expect(sub, `${subId} nem található`).toBeDefined();
      const forbiddenTerms = ['aránylánc', 'nagyítás', 'területarány', 'szorzós példákat', 'százalékháromszög', 'százalékpont'];
      const entries = [
        ...collectVisibleTextForLevel(sub.lesson ?? [], '6-osztaly').map((e) => ({ ...e, label: `theory/${e.label}` })),
        ...collectVisibleTextForLevel(sub.workedExamples ?? [], '6-osztaly').map((e) => ({ ...e, label: `examples/${e.label}` })),
      ];

      const violations: string[] = [];
      for (const entry of entries) {
        const lower = entry.text.toLowerCase();
        for (const term of forbiddenTerms) {
          if (lower.includes(term)) {
            violations.push(`${entry.label} tartalmazza: "${term}"`);
          }
        }
      }

      expect(violations, `${subId} (6-osztaly) csak 8.-os tiltott fogalmak: ${violations.join('; ')}`).toEqual([]);
    },
  );
});

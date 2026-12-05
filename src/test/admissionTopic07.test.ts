import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { InlineMarkdown, LessonMarkdown } from '@/components/math/admission/lesson/LessonMarkdown';
import { admissionTopics } from '@/components/math/admission/registry';
import { geometriaTopic } from '@/components/math/admission/topics/07-geometriai-alakzatok';
import {
  ALL_EXAM_TYPES,
  EXAM_TYPE_LABEL,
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
const TOPIC_DIR = resolve(ROOT, 'src/components/math/admission/topics/07-geometriai-alakzatok');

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
  expectedReadmeCheckmarks: number;
  quizPrefixes: Partial<Record<ExamType, string>>;
}

const SUBTOPICS_7_1_TO_7_7: SubtopicSpec[] = [
  {
    number: '7.1',
    folder: '01-alapfogalmak',
    id: 'a-geo-alapfogalmak',
    title: 'Alapfogalmak: pont, egyenes, szakasz, párhuzamos és merőleges',
    shortTitle: 'Alapfogalmak, párhuzamos, merőleges',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'galap4-', '6-osztaly': 'galap6-', '9-osztaly': 'galap8-' },
  },
  {
    number: '7.2',
    folder: '02-szogek',
    id: 'a-geo-szogek',
    title: 'Szögek és szögpárok',
    shortTitle: 'Szögek és szögpárok',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'szog4-', '6-osztaly': 'szog6-', '9-osztaly': 'szog8-' },
  },
  {
    number: '7.3',
    folder: '03-haromszogek',
    id: 'a-geo-haromszogek',
    title: 'Háromszögek: fajták, belső és külső szögek',
    shortTitle: 'Háromszögek',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'har4-', '6-osztaly': 'har6-', '9-osztaly': 'har8-' },
  },
  {
    number: '7.4',
    folder: '04-negyszogek-sokszogek',
    id: 'a-geo-sikidomok',
    title: 'Négyszögek és sokszögek',
    shortTitle: 'Négyszögek és sokszögek',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'nsz4-', '6-osztaly': 'nsz6-', '9-osztaly': 'nsz8-' },
  },
  {
    number: '7.5',
    folder: '05-kor',
    id: 'a-geo-kor',
    title: 'A kör és részei, Thalész-tétel',
    shortTitle: 'A kör, Thalész-tétel',
    allowedLevels: ['6-osztaly', '9-osztaly'],
    explicitLevelsField: ['6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 2,
    quizPrefixes: { '6-osztaly': 'kor6-', '9-osztaly': 'kor8-' },
  },
  {
    number: '7.6',
    folder: '06-szogszamitas',
    id: 'a-geo-szogszamitas',
    title: 'Szögszámítás összetett ábrákon',
    shortTitle: 'Szögszámítás összetett ábrákon',
    allowedLevels: ['9-osztaly'],
    explicitLevelsField: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'szsz8-' },
  },
  {
    number: '7.7',
    folder: '07-pitagorasz',
    id: 'a-geo-pitagorasz',
    title: 'Pitagorasz-tétel',
    shortTitle: 'Pitagorasz-tétel',
    allowedLevels: ['9-osztaly'],
    explicitLevelsField: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'pit8-' },
  },
];

const figureModules = import.meta.glob<Record<string, unknown>>(
  '../components/math/admission/topics/07-geometriai-alakzatok/*/figures.tsx',
  { eager: true },
);

function assertValidSvg(node: ReactNode, context: string): string {
  expect(isValidElement(node), `${context}: figure nem érvényes React elem`).toBe(true);
  const html = renderToStaticMarkup(node as ReactElement);
  expect(html, `${context}: renderelt ábra nem tartalmaz <svg elemet`).toMatch(/<svg[\s>]/);
  expect(html, `${context}: renderelt ábra nem tartalmaz </svg> zárótagot`).toContain('</svg>');
  return html;
}

/**
 * Magyar derékszög-szabály ellenőrzése renderelt SVG HTML-ben:
 *  - Tilos kis (<24×24) vagy elforgatott <rect> elem (geometriai négyzetekhez <polygon>/<path> kötelező).
 *  - Minden [data-right-angle="mark"] csoportnak tartalmaznia kell ívet (<path d="... A ...">) és középponti pontot (<circle>).
 * Visszaadja a talált [data-right-angle="mark"] jelölések számát.
 */
function assertHungarianRightAnglesInSvgHtml(html: string, context: string): number {
  const rectTags = [...html.matchAll(/<rect\b([^>]*?)\/?>/gi)];
  for (const match of rectTags) {
    const attrs = match[1];
    expect(
      attrs,
      `${context}: elforgatott <rect> tilos a 7. témakör SVG-ábráiban (${match[0]})`,
    ).not.toMatch(/\btransform\s*=/i);

    const widthMatch = attrs.match(/(?:^|\s)width\s*=\s*"([^"]+)"/i);
    const heightMatch = attrs.match(/(?:^|\s)height\s*=\s*"([^"]+)"/i);
    const width = widthMatch ? Number.parseFloat(widthMatch[1]) : Number.NaN;
    const height = heightMatch ? Number.parseFloat(heightMatch[1]) : Number.NaN;

    expect(
      Number.isFinite(width) && Number.isFinite(height),
      `${context}: érvénytelen <rect> méret (${match[0]})`,
    ).toBe(true);

    expect(
      width <= 24 && height <= 24,
      `${context}: kis négyzet/téglalap <rect> (${width}×${height}) tilos; használj <polygon>/<path> vagy RightAngleMark jelölést (${match[0]})`,
    ).toBe(false);
  }

  const rightAngleGroups = [...html.matchAll(/<g\b[^>]*\bdata-right-angle="mark"[^>]*>([\s\S]*?)<\/g>/gi)];
  for (const group of rightAngleGroups) {
    const inner = group[1];
    const dMatch = inner.match(/<path\b[^>]*\bd="([^"]*)"/i);
    expect(
      dMatch,
      `${context}: a data-right-angle="mark" elemnek tartalmaznia kell egy ív <path ... d="... A ..."> elemet`,
    ).toBeTruthy();

    const arcMatch = dMatch![1].match(
      /M\s*([+-]?\d+(?:\.\d+)?)[,\s]+([+-]?\d+(?:\.\d+)?)\s*A\s*([+-]?\d+(?:\.\d+)?)[,\s]+([+-]?\d+(?:\.\d+)?)[,\s]+0[,\s]+([01])[,\s]+([01])[,\s]+([+-]?\d+(?:\.\d+)?)[,\s]+([+-]?\d+(?:\.\d+)?)/i,
    );
    expect(
      arcMatch,
      `${context}: a data-right-angle="mark" ív <path d="${dMatch![1]}"> nem illeszkedik a "M x1 y1 A rx ry 0 largeArc sweep x2 y2" formátumra`,
    ).toBeTruthy();

    const x1 = Number.parseFloat(arcMatch![1]);
    const y1 = Number.parseFloat(arcMatch![2]);
    const rx = Number.parseFloat(arcMatch![3]);
    const ry = Number.parseFloat(arcMatch![4]);
    const largeArc = Number.parseInt(arcMatch![5], 10);
    const x2 = Number.parseFloat(arcMatch![7]);
    const y2 = Number.parseFloat(arcMatch![8]);

    expect(largeArc, `${context}: a derékszög-jelölés íve nem lehet nagyív (largeArc !== 0): ${dMatch![1]}`).toBe(0);
    expect(
      Math.abs(rx - ry),
      `${context}: a derékszög-jelölés íve körív legyen (rx !== ry: ${rx} vs ${ry})`,
    ).toBeLessThanOrEqual(0.01);

    const chord = Math.hypot(x2 - x1, y2 - y1);
    expect(
      Math.abs(chord - rx * Math.SQRT2),
      `${context}: a derékszög-jelölés ívének húrhossza (${chord.toFixed(2)}) nem egyezik a 90°-os r·√2 (${(rx * Math.SQRT2).toFixed(2)}) értékkel`,
    ).toBeLessThanOrEqual(0.5);

    expect(
      inner,
      `${context}: a data-right-angle="mark" elemnek tartalmaznia kell egy középponti <circle> pontot`,
    ).toMatch(/<circle\b/);
  }

  return rightAngleGroups.length;
}

function assertFiguresSourceConforms(source: string, folder: string) {
  const stripped = source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '');

  expect(
    stripped,
    `${folder}/figures.tsx forráskódja nem tartalmaz data-right-angle="mark" magyar derékszög-jelölést`,
  ).toContain('data-right-angle="mark"');

  const rectTags = [...stripped.matchAll(/<rect\b([\s\S]*?)\/?>/g)];
  for (const match of rectTags) {
    const attrs = match[1];
    expect(
      attrs,
      `${folder}/figures.tsx: elforgatott <rect> tilos (<rect${attrs}>)`,
    ).not.toMatch(/\btransform\s*=/);

    const wLit = attrs.match(/(?:^|\s)width\s*=\s*(?:\{\s*(\d+(?:\.\d+)?)\s*\}|"(\d+(?:\.\d+)?)")/);
    const hLit = attrs.match(/(?:^|\s)height\s*=\s*(?:\{\s*(\d+(?:\.\d+)?)\s*\}|"(\d+(?:\.\d+)?)")/);
    if (wLit && hLit) {
      const w = Number.parseFloat(wLit[1] ?? wLit[2]);
      const h = Number.parseFloat(hLit[1] ?? hLit[2]);
      expect(
        w <= 24 && h <= 24,
        `${folder}/figures.tsx: kis <rect> (${w}×${h}) tilos; használj <polygon>/<path> vagy RightAngleMark jelölést`,
      ).toBe(false);
    }
  }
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

function extractSvgText(html: string): string {
  const ariaLabels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]);
  const textContent = html.replace(/<[^>]+>/g, ' ');
  return [...ariaLabels, textContent].join(' ').replace(/\s+/g, ' ').trim();
}

function findQuizQuestionById(id: string): PracticeQuestion | undefined {
  for (const sub of geometriaTopic.subtopics) {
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

describe('7. Geometriai alakzatok (7.1–7.7) – témakör teljesség és integráció', () => {
  it('mind a 7 altéma aktív, sorrendjük és azonosítóik pontosak, egyik sem comingSoon', () => {
    expect(geometriaTopic.id).toBe('a-geometria');
    expect(geometriaTopic.subtopics).toHaveLength(7);
    expect(geometriaTopic.subtopics.map((s) => s.id)).toEqual(SUBTOPICS_7_1_TO_7_7.map((s) => s.id));
    expect(geometriaTopic.subtopics[3].id).toBe('a-geo-sikidomok');

    for (const sub of geometriaTopic.subtopics) {
      expect(sub.comingSoon, `${sub.id} még comingSoon!`).not.toBe(true);
      expect(hasContent(sub), `${sub.id} hasContent(sub) === false`).toBe(true);
    }
  });

  it('a README.md és az admissionSearchCatalog.json frissítve van a 7.1–7.7 altémákra', () => {
    const readme = readFileSync(resolve(TOPIC_DIR, 'README.md'), 'utf8');
    for (const spec of SUBTOPICS_7_1_TO_7_7) {
      const rowMatch = readme.match(new RegExp(`\\|\\s*${spec.number.replace('.', '\\.')}\\s*\\|[^\\n]+`));
      expect(rowMatch, `README.md nem tartalmazza a ${spec.number} sort`).toBeTruthy();
      expect(rowMatch![0], `README.md ${spec.number} sora még nem 'kész'`).toContain('kész');
      expect(rowMatch![0], `README.md ${spec.number} sora még 'hamarosan'`).not.toContain('hamarosan');

      const checkmarks = rowMatch![0].match(/✓/g) ?? [];
      expect(
        checkmarks,
        `README.md ${spec.number} sorában pontosan ${spec.expectedReadmeCheckmarks} ✓ jelölés kell`,
      ).toHaveLength(spec.expectedReadmeCheckmarks);
    }

    const topic7Catalog = catalog.find((t) => t.id === 'a-geometria');
    expect(topic7Catalog).toBeDefined();
    expect(topic7Catalog!.subtopics).toHaveLength(7);
    expect(topic7Catalog!.subtopics.map((s) => s.id)).toEqual(SUBTOPICS_7_1_TO_7_7.map((s) => s.id));

    for (const spec of SUBTOPICS_7_1_TO_7_7) {
      const entry = topic7Catalog!.subtopics.find((s) => s.id === spec.id);
      expect(entry, `admissionSearchCatalog.json: hiányzik a(z) ${spec.id}`).toBeDefined();
      expect(entry!.comingSoon, `admissionSearchCatalog.json: ${entry!.id} még comingSoon: true`).toBe(false);

      const expectedLevelLabels = ALL_EXAM_TYPES.filter((e) => spec.allowedLevels.includes(e)).map(
        (e) => EXAM_TYPE_LABEL[e],
      );
      expect(
        entry!.levels,
        `admissionSearchCatalog.json: ${entry!.id} levels címkék nem egyeznek`,
      ).toEqual(expectedLevelLabels);
    }
  });

  it('a 7. témakör összesen 480 kvízkérdést tartalmaz, és minden ID egyedi a teljes felvételi rendszerben', () => {
    const seenInTopic7 = new Map<string, string>();
    const otherTopicIds = new Map<string, string>();
    const duplicates: string[] = [];

    for (const topic of admissionTopics) {
      if (topic.id === geometriaTopic.id) continue;
      for (const sub of topic.subtopics) {
        for (const item of collectAllQuestionIdsFromSubtopic(sub)) {
          if (!otherTopicIds.has(item.id)) {
            otherTopicIds.set(item.id, `${topic.id}/${item.source}`);
          }
        }
      }
    }

    let totalTopic7Questions = 0;
    for (const sub of geometriaTopic.subtopics) {
      const ids = collectAllQuestionIdsFromSubtopic(sub);
      totalTopic7Questions += ids.length;
      for (const item of ids) {
        const prevInTopic7 = seenInTopic7.get(item.id);
        if (prevInTopic7) {
          duplicates.push(`${item.id}: ${prevInTopic7} vs ${item.source}`);
        } else {
          seenInTopic7.set(item.id, item.source);
        }
        const collisionInOther = otherTopicIds.get(item.id);
        if (collisionInOther) {
          duplicates.push(`${item.id}: ${item.source} vs ${collisionInOther}`);
        }
      }
    }

    expect(totalTopic7Questions, 'a 7. témakörben pontosan 16 × 30 = 480 kvízkérdésnek kell lennie').toBe(480);
    expect(duplicates, `Ütköző kvíz-azonosítók a 7. témakörben: ${duplicates.join('; ')}`).toEqual([]);
  });
});

describe.each(SUBTOPICS_7_1_TO_7_7)('$number $title ($folder) – elfogadási ellenőrzés', (spec) => {
  const sub = geometriaTopic.subtopics.find((s) => s.id === spec.id)!;
  const subDir = resolve(TOPIC_DIR, spec.folder);

  it('metaadatok, levels, requirements* és fájlszerkezet pontosak', () => {
    expect(sub, `${spec.id} hiányzik a geometriaTopic.subtopics tömbből`).toBeDefined();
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

  it('figures.tsx >= 4 SVG-komponenst exportál, és minden SVG megfelel a magyar derékszög-jelölés szabályának', () => {
    const modKey = Object.keys(figureModules).find((k) => k.endsWith(`/${spec.folder}/figures.tsx`));
    expect(modKey, `${spec.folder}/figures.tsx nem található a modulok között`).toBeDefined();
    const figMod = figureModules[modKey!];
    const exportedComponents = Object.values(figMod).filter((v) => typeof v === 'function');
    expect(exportedComponents.length, `${spec.folder}/figures.tsx legalább 4 ábrakomponenst exportáljon`).toBeGreaterThanOrEqual(4);

    const figuresSource = readFileSync(resolve(subDir, 'figures.tsx'), 'utf8');
    assertFiguresSourceConforms(figuresSource, spec.folder);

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

    let totalRightAngleMarks = 0;

    for (const item of figuresToRender) {
      const html = assertValidSvg(item.node, item.label);
      totalRightAngleMarks += assertHungarianRightAnglesInSvgHtml(html, item.label);
    }

    if (sub.practiceQuiz) {
      for (const [level, quiz] of Object.entries(sub.practiceQuiz)) {
        if (!quiz) continue;
        for (const diff of ['easy', 'medium', 'hard'] as const) {
          quiz[diff].forEach((q) => {
            if (q.figure !== undefined) {
              const html = assertValidSvg(q.figure, `${spec.folder}/${level}/${q.id}`);
              totalRightAngleMarks += assertHungarianRightAnglesInSvgHtml(html, `${spec.folder}/${level}/${q.id}`);
            }
          });
        }
      }
    }

    expect(
      totalRightAngleMarks,
      `${spec.folder}: a renderelt SVG-ábrákban meg kell jelennie a magyar derékszög-jelölésnek (data-right-angle="mark")`,
    ).toBeGreaterThanOrEqual(1);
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

const FORBIDDEN_GRADE_4_TERMS = [
  'pitagorasz',
  'thalész',
  'váltószög',
  'egyállású',
  'csúcsszög',
  'mellékszög',
  'háromszög-egyenlőtlenség',
  'húr',
  'érintő',
  'trapéz',
  'rombusz',
  'deltoid',
  'paralelogramma',
];

const FORBIDDEN_GRADE_6_TERMS = [
  'pitagorasz',
  'thalész',
  'váltószög',
  'egyállású',
  'háromszög-egyenlőtlenség',
  'szabályos sokszög',
  'érintő',
];

const FORBIDDEN_TOPIC_7_BOUNDARY_TERMS = [
  'területe',
  'kerülete',
  'felszíne',
  'térfogata',
  'cm²',
  'cm³',
  'szimmetriatengely',
  'tükörkép',
  'súlyvonal',
  'súlypont',
  'magasságpont',
  'beírt kör',
  'köré írt kör',
  'középvonal',
];

/**
 * Konkrét kvízábra-szivárgás elleni regressziós esetek (SPEC 5/8, mind a 7 altémából).
 */
const QUIZ_FIGURE_NO_LEAKAGE_CASES: { id: string; forbidden: string[] }[] = [
  // 7.1 Alapfogalmak
  { id: 'galap4-e-1', forbidden: ['Szakasz', 'szakasz'] },
  { id: 'galap4-e-4', forbidden: ['Félegyenes', 'félegyenes'] },
  { id: 'galap6-m-2', forbidden: ['3,6', '3.6', '5,4', '6,0'] },
  { id: 'galap8-e-3', forbidden: ['párhuzamos egyenes', 'f₁', 'f₂'] },
  { id: 'galap8-e-5', forbidden: ['AB = CD', 'egyenlők'] },
  // 7.2 Szögek és szögpárok
  { id: 'szog4-e-2', forbidden: ['Hegyesszög', 'hegyesszög', '40°'] },
  { id: 'szog4-e-7', forbidden: ['Tompaszög', 'tompaszög', '132°'] },
  { id: 'szog4-m-8', forbidden: ['Hegyesszög', 'hegyesszög', '57°'] },
  { id: 'szog6-m-2', forbidden: ['125°', '125'] },
  { id: 'szog6-m-5', forbidden: ['75°', '75'] },
  { id: 'szog8-e-4', forbidden: ['122°', '122'] },
  // 7.3 Háromszögek
  { id: 'har4-e-10', forbidden: ['Derékszögű háromszög', 'Van benne 1 derékszög'] },
  { id: 'har4-m-1', forbidden: ['6 háromszög', '6 db'] },
  { id: 'har4-m-6', forbidden: ['két egyenlő szárral', 'Egyenlő szárú'] },
  { id: 'har6-e-4', forbidden: ['60°', '60'] },
  { id: 'har6-e-9', forbidden: ['Egyenlő oldalú', '60°', 'Mind a 3 oldal egyenlő'] },
  { id: 'har6-m-1', forbidden: ['70°', '70'] },
  { id: 'har8-e-3', forbidden: ['108°', '108'] },
  { id: 'har8-e-8', forbidden: ["β' = α + γ", "β + β' = 180°"] },
  // 7.4 Négyszögek és sokszögek
  { id: 'nsz4-e-6', forbidden: ['Hatszög', 'hatszög'] },
  { id: 'nsz6-e-4', forbidden: ['Deltoid', 'deltoid'] },
  { id: 'nsz6-m-1', forbidden: ['104°', '104'] },
  { id: 'nsz6-m-5', forbidden: ['136°', '136'] },
  { id: 'nsz8-e-6', forbidden: ['Ötszög'] },
  { id: 'nsz8-m-5', forbidden: ['108°', '108', 'Ötszög', 'ötszög'] },
  { id: 'nsz8-m-10', forbidden: ['100°', '100'] },
  // 7.5 A kör és részei, Thalész-tétel
  { id: 'kor6-e-4', forbidden: ['sugár', 'Sugár'] },
  { id: 'kor6-e-5', forbidden: ['csak a határpontok', 'körvonal + belső pontok', 'd = r', 'd ≤ r'] },
  { id: 'kor8-e-5', forbidden: ['55°', '55'] },
  { id: 'kor8-e-7', forbidden: ['42°', '42'] },
  { id: 'kor8-m-3', forbidden: ['34°', '34'] },
  { id: 'kor8-h-1', forbidden: ['52°', '52'] },
  // 7.6 Szögszámítás összetett ábrákon
  { id: 'szsz8-e-1', forbidden: ['48°', '48'] },
  { id: 'szsz8-e-3', forbidden: ['77°', '77'] },
  { id: 'szsz8-m-1', forbidden: ['12°', '12'] },
  { id: 'szsz8-m-8', forbidden: ['52°', '52'] },
  // 7.7 Pitagorasz-tétel
  { id: 'pit8-e-2', forbidden: ['5 cm', '5cm'] },
  { id: 'pit8-e-4', forbidden: ['25'] },
  { id: 'pit8-e-7', forbidden: ['10 cm', '10'] },
  { id: 'pit8-m-3', forbidden: ['12 cm', '12'] },
  { id: 'pit8-m-4', forbidden: ['10 cm', '10'] },
  { id: 'pit8-m-6', forbidden: ['8 cm', '8'] },
  { id: 'pit8-m-7', forbidden: ['12 m', '12'] },
  { id: 'pit8-h-1', forbidden: ['m = 4', ' 4 cm'] },
];

function findForbiddenTerms(
  entries: { label: string; text: string }[],
  forbiddenTerms: string[],
): string[] {
  const violations: string[] = [];
  for (const entry of entries) {
    const lower = entry.text.toLowerCase();
    for (const term of forbiddenTerms) {
      if (lower.includes(term)) {
        violations.push(`${entry.label} tartalmazza: "${term}"`);
      }
    }
  }
  return violations;
}

describe('7. témakör – regressziós ellenőrzések (évfolyam-elszigetelés, témahatárok és kvízábra-szivárgás)', () => {
  it.each(['a-geo-alapfogalmak', 'a-geo-szogek', 'a-geo-haromszogek', 'a-geo-sikidomok'])(
    '%s (8-osztaly / 4. o.): nem tartalmaz felsőbb osztályos vagy tiltott fogalmakat',
    (subId) => {
      const sub = geometriaTopic.subtopics.find((s) => s.id === subId)!;
      expect(sub, `${subId} nem található`).toBeDefined();
      const quiz = sub.practiceQuiz?.['8-osztaly'];
      const entries = [
        ...collectVisibleTextForLevel(sub.lesson ?? [], '8-osztaly').map((e) => ({ ...e, label: `theory/${e.label}` })),
        ...collectVisibleTextForLevel(sub.workedExamples ?? [], '8-osztaly').map((e) => ({ ...e, label: `examples/${e.label}` })),
        ...(quiz ? collectQuizTextStrings(quiz, 'quiz/negyedik') : []),
      ];

      const violations = findForbiddenTerms(entries, FORBIDDEN_GRADE_4_TERMS);
      expect(violations, `${subId} (8-osztaly) tiltott fogalmak: ${violations.join('; ')}`).toEqual([]);
    },
  );

  it.each(['a-geo-alapfogalmak', 'a-geo-szogek', 'a-geo-haromszogek', 'a-geo-sikidomok', 'a-geo-kor'])(
    '%s (6-osztaly / 6. o.): nem tartalmaz 8.-os vagy tiltott fogalmakat',
    (subId) => {
      const sub = geometriaTopic.subtopics.find((s) => s.id === subId)!;
      expect(sub, `${subId} nem található`).toBeDefined();
      const quiz = sub.practiceQuiz?.['6-osztaly'];
      const entries = [
        ...collectVisibleTextForLevel(sub.lesson ?? [], '6-osztaly').map((e) => ({ ...e, label: `theory/${e.label}` })),
        ...collectVisibleTextForLevel(sub.workedExamples ?? [], '6-osztaly').map((e) => ({ ...e, label: `examples/${e.label}` })),
        ...(quiz ? collectQuizTextStrings(quiz, 'quiz/hatodik') : []),
      ];

      const violations = findForbiddenTerms(entries, FORBIDDEN_GRADE_6_TERMS);
      expect(violations, `${subId} (6-osztaly) tiltott fogalmak: ${violations.join('; ')}`).toEqual([]);
    },
  );

  it.each(SUBTOPICS_7_1_TO_7_7)(
    '$number $id: a teljes altéma betartja a 7. témakör témahatárait (nincs terület/kerület, szimmetria, Topic 9 nevezetes vonal)',
    (spec) => {
      const sub = geometriaTopic.subtopics.find((s) => s.id === spec.id)!;
      expect(sub, `${spec.id} nem található`).toBeDefined();

      const entries: { label: string; text: string }[] = [];
      for (const exam of spec.allowedLevels) {
        const quiz = sub.practiceQuiz?.[exam];
        entries.push(
          ...collectVisibleTextForLevel(sub.lesson ?? [], exam).map((e) => ({ ...e, label: `${exam}/theory/${e.label}` })),
          ...collectVisibleTextForLevel(sub.workedExamples ?? [], exam).map((e) => ({
            ...e,
            label: `${exam}/examples/${e.label}`,
          })),
          ...(quiz ? collectQuizTextStrings(quiz, `${exam}/quiz`) : []),
        );
      }

      const violations = findForbiddenTerms(entries, FORBIDDEN_TOPIC_7_BOUNDARY_TERMS);
      expect(violations, `${spec.id} témahatár-sértések: ${violations.join('; ')}`).toEqual([]);
    },
  );

  it('a kvízkérdések SVG-ábrái nem tartalmaznak nyers $-t vagy NaN/undefined értéket, és az ábra nélküli kérdések önállóak', () => {
    const missingFigureRefs: string[] = [];

    for (const sub of geometriaTopic.subtopics) {
      if (!sub.practiceQuiz) continue;
      for (const [level, quiz] of Object.entries(sub.practiceQuiz)) {
        if (!quiz) continue;
        for (const diff of ['easy', 'medium', 'hard'] as const) {
          for (const q of quiz[diff]) {
            if (q.figure === undefined) {
              if (
                /\b(az|a fenti|az előző)\s+ábrá(?!zol)/i.test(q.question) ||
                /\b(az|a fenti|az előző)\s+ábra\b/i.test(q.question) ||
                /előző feladat/i.test(q.question)
              ) {
                missingFigureRefs.push(`${sub.id}/${level}/${q.id}: "${q.question}"`);
              }
              continue;
            }
            const html = renderToStaticMarkup(q.figure as ReactElement);
            const visibleText = extractSvgText(html);
            expect(visibleText, `${sub.id}/${level}/${q.id}: nyers '$' az SVG szövegben`).not.toContain('$');
            expect(html, `${sub.id}/${level}/${q.id}: 'NaN' az SVG-ben`).not.toMatch(/\bNaN\b/);
            expect(html, `${sub.id}/${level}/${q.id}: 'undefined' az SVG-ben`).not.toMatch(/\bundefined\b/);
          }
        }
      }
    }

    expect(
      missingFigureRefs,
      `Ábra nélküli kvízkérdés hiányzó ábrára vagy előző feladatra hivatkozik: ${missingFigureRefs.join('; ')}`,
    ).toEqual([]);
  });

  it.each(QUIZ_FIGURE_NO_LEAKAGE_CASES)(
    'a $id kvízkérdés SVG-ábrája nem szivárogtatja ki a választ',
    ({ id, forbidden }) => {
      const q = findQuizQuestionById(id);
      expect(q, `${id} kvízkérdés nem található`).toBeDefined();
      expect(q!.figure, `${id} kérdéshez tartoznia kell ábrának`).toBeDefined();
      const html = renderToStaticMarkup(q!.figure as ReactElement);
      const visibleText = extractSvgText(html);
      for (const token of forbidden) {
        expect(
          visibleText,
          `${id}: a renderelt SVG szöveg nem tartalmazhatja a(z) "${token}" szöveget`,
        ).not.toContain(token);
      }
    },
  );
});

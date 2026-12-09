import { beforeAll, describe, expect, it } from 'vitest';
import { createMeasure } from '@/lib/vectorPdf/fonts';
import { splitEmoji } from '@/lib/vectorPdf/images';
import type { Cmd, Measure, Page } from '@/lib/vectorPdf/types';
import { generateSudoku } from '@/lib/sudokuUtils';
import { buildSudokuPages } from '@/components/math/tools/sudoku-generator/sudokuPdf';
import { buildMatchingPages, posOf } from '@/components/math/tools/matching-creator/matchingPdf';
import { buildPuzzlePages } from '@/components/math/tools/puzzle-maker/puzzlePdf';
import { buildWordSearchPages, DIR_OFFSETS } from '@/components/math/tools/word-search/wordSearchPdf';
import { buildSurveyPages, cleanText, multiStats, singleStats } from '@/components/math/tools/feedback/surveyPdf';
import { buildAlgebraWorksheetPages, type WsTask } from '@/components/math/tools/algebra-cloud/algebraWorksheetPdf';
import type { SurveyResponse } from '@/types/surveyFeedback';

const EPS = 0.5;
const nums = (c: Cmd): number[] => {
  switch (c.k) {
    case 'text': return [c.x, c.y, c.size];
    case 'line': return [c.x1, c.y1, c.x2, c.y2, c.w];
    case 'rect': return [c.x, c.y, c.w, c.h, c.lw];
    case 'circle': return [c.cx, c.cy, c.r, c.lw];
    case 'poly': return c.pts.flat().concat(c.lw);
    case 'image': return [c.x, c.y, c.w, c.h];
  }
};
const inside = (p: Page, c: Cmd): boolean => {
  const inX = (x: number) => x >= -EPS && x <= p.w + EPS;
  const inY = (y: number) => y >= -EPS && y <= p.h + EPS;
  switch (c.k) {
    case 'text': return inX(c.x) && inY(c.y);
    case 'line': return inX(c.x1) && inX(c.x2) && inY(c.y1) && inY(c.y2);
    case 'rect': case 'image': return c.w >= 0 && c.h >= 0 && inX(c.x) && inX(c.x + c.w) && inY(c.y) && inY(c.y + c.h);
    case 'circle': return inX(c.cx - c.r) && inX(c.cx + c.r) && inY(c.cy - c.r) && inY(c.cy + c.r);
    case 'poly': return c.pts.every(([x, y]) => inX(x) && inY(y));
  }
};
const checkPages = (pages: Page[]) => {
  expect(pages.length).toBeGreaterThan(0);
  for (const p of pages) {
    for (const c of p.cmds) {
      expect(nums(c).every(Number.isFinite), JSON.stringify(c)).toBe(true);
      expect(inside(p, c), JSON.stringify(c)).toBe(true);
    }
  }
};
const texts = (p: Page) => p.cmds.filter((c): c is Extract<Cmd, { k: 'text' }> => c.k === 'text').map((c) => c.s);

let measure: Measure;
beforeAll(async () => {
  measure = await createMeasure();
});

describe('Sudoku, Párosító, Keresztrejtvény', () => {
  it('sudoku: 1, 4 és 6 feladvány', () => {
    for (const [n, type] of [[1, 'classic'], [4, 'mini6'], [6, 'extreme']] as const) {
      const r = buildSudokuPages(Array.from({ length: n }, () => generateSudoku(type, 'medium')), type, 'medium', measure);
      checkPages([r.task, r.key]);
    }
  });

  it('párosító: kettes csoportok képletekkel', () => {
    const items = Array.from({ length: 8 }, (_, i) => [
      { content: `\\frac{${i + 1}}{${i + 2}}`, type: 'math' as const, groupId: `g${i}`, elementIndex: 0 },
      { content: `${i + 1} : ${i + 2}`, type: 'text' as const, groupId: `g${i}`, elementIndex: 1 },
    ]).flat().map((it, i) => ({ ...it, pos: posOf(i) }));
    const r = buildMatchingPages({ title: 'Törtek', groupSize: 2, solution: 'KINCSVAD', items, images: {} }, measure);
    checkPages([r.task, r.key]);
  });

  it('keresztrejtvény: a kiemelt oszlop egy vonalban', () => {
    const rows = [['Mennyi 7 · 8?', 'ÖTVENHAT', 1], ['$\\sqrt{81}$', 'KILENC', 3], ['Hány perc egy óra?', 'HATVAN', 2]] as const;
    const max = Math.max(...rows.map((r) => r[2]));
    const r = buildPuzzlePages({ title: 'Rejtvény', rows: rows.map(([q, a, h]) => ({ question: q, answer: a, highlightIndex: h, offset: max - h })) }, measure);
    checkPages([r.task, r.key]);
  });
});

describe('Szókereső', () => {
  const letters = Array.from({ length: 12 }, (_, r) => Array.from({ length: 12 }, (_, c) => 'ABCDEFGHIJKL'[(r + c) % 12]));
  const placed = [
    { word: 'MATEK', row: 0, col: 0, dir: 'RIGHT' as const },
    { word: 'TÖRT', row: 11, col: 11, dir: 'DIAGONAL_UL' as const },
    { word: 'KÖR', row: 5, col: 2, dir: 'DOWN' as const },
  ];

  it('a lapok a papíron belül maradnak, a kulcsban szavanként egy kapszula', () => {
    for (const showWords of [true, false]) {
      const r = buildWordSearchPages({ letters, placed, directions: ['RIGHT', 'LEFT', 'DOWN', 'UP', 'DIAGONAL'], showWords }, measure);
      checkPages([r.task, r.key]);
      expect(r.key.cmds.filter((c) => c.k === 'poly' && c.closed).length).toBe(placed.length + 8 /* nyílhegyek: 4 egyenes + 4 átlós */);
      expect(texts(r.task).includes('MATEK')).toBe(showWords);
      expect(texts(r.key).includes('MATEK')).toBe(true);
    }
  });

  it('nagy rács (30×30) is elfér', () => {
    const big = Array.from({ length: 30 }, () => Array.from({ length: 30 }, () => 'Ő'));
    const r = buildWordSearchPages({ letters: big, placed, directions: ['RIGHT'], showWords: true }, measure);
    checkPages([r.task, r.key]);
  });

  it('irányeltolások', () => {
    expect(DIR_OFFSETS.DIAGONAL_UR).toEqual([-1, 1]);
  });
});

describe('Visszajelző lap összesítő', () => {
  const resp = (i: number, extra: Record<string, unknown> = {}): SurveyResponse => ({
    id: `r${i}`,
    answers: {
      q1_love_math: ['very', 'rather_yes', 'medium'][i % 3],
      q6_helps_most: ['practice', i % 2 ? 'diakzona' : 'pair_work'],
      q9_diakzona_helpfulness: i % 2 ? 'a_lot' : 'not_used',
      q12_teacher_strengths: i % 2 ? 'Türelmes 😀 és jól magyaráz.' : '   ',
      q11_diakzona_feedback: { first: 'A játékok', second: '' },
      ...extra,
    },
  } as unknown as SurveyResponse);

  it('statisztikák', () => {
    const rs = [0, 1, 2, 3].map((i) => resp(i));
    const q1 = singleStats(rs, 'q1_love_math');
    expect(q1.rows.find((r) => r.label === 'Nagyon')?.count).toBe(2);
    expect(q1.avg).toBeCloseTo((5 + 4 + 3 + 5) / 4);
    // a 0 pontos „Még nem használtam” nem rontja az átlagot
    expect(singleStats(rs, 'q9_diakzona_helpfulness').avg).toBe(4);
    const q6 = multiStats(rs, 'q6_helps_most');
    expect(q6[0]).toMatchObject({ label: 'Sok gyakorlás', count: 4, pct: 100 });
    expect(cleanText('Szuper 😀👍  óra!')).toBe('Szuper óra!');
  });

  it('sok szöveges válasz több oldalra tördelődik, mind rajta van', () => {
    const long = 'Nagyon hosszú válasz, amely biztosan több sorba törik, mert sok mindent szeretne elmondani a matekórákról és a feladatokról. '.repeat(3);
    const rs = Array.from({ length: 40 }, (_, i) => resp(i, { q13_teacher_changes: `${i + 1}. ${long}` }));
    const pages = buildSurveyPages({ className: '7.b', dateLabel: '2026. december 9.', responses: rs }, measure);
    checkPages(pages);
    expect(pages.length).toBeGreaterThan(2);
    const all = pages.flatMap(texts).join(' ');
    for (let i = 1; i <= 40; i++) expect(all).toContain(`„${i}.`);
    expect(texts(pages[pages.length - 1]).some((s) => s === `${pages.length} / ${pages.length}. oldal`)).toBe(true);
  });

  it('üres osztály', () => {
    checkPages(buildSurveyPages({ className: '', dateLabel: '', responses: [] }, measure));
  });
});

describe('Algebra-felhős feladatlapok', () => {
  const A = { symbol: 'a', emoji: '🍎', label: 'Alma' };
  const task = (mode: WsTask['mode'], groups: number, kind: 'answer' | 'factor', coeff = 3): WsTask => ({
    headline: `${groups} · (${coeff}🍎 + 2)`, sideNote: 'megjegyzés', mode, givenLabel: 'Kiinduló:',
    groups: Array.from({ length: groups }, (_, i) => ({ title: `${i + 1}. csomag`, items: [{ ...A, coeff }, { symbol: '1', emoji: '🪙', coeff: -2 }], text: `${coeff}🍎 - 2` })),
    workLabel: 'Rajzolj:', workBoxes: kind === 'factor' ? 5 : 1, eqLabel: 'Felírás', eqHint: 'Töltsd ki!', eqLeft: `${coeff}🍎 - 2`,
    eqKind: kind, solution: `${groups} · (${coeff}🍎 - 2)`, solutionNote: 'Minden felhőbe: 3 db 🍎',
  });
  const modes: WsTask['mode'][] = ['concrete', 'concrete-fused', 'bridge', 'abstract'];

  it('minden ábrázolás, 2 és 4 feladat/lap, megoldókulccsal, emoji nélkül is', () => {
    for (const perPage of [2, 4] as const) {
      for (const color of [true, false]) {
        const tasks = modes.flatMap((m) => [task(m, 5, 'answer', 12), task(m, 1, 'factor', 30)]);
        const pages = buildAlgebraWorksheetPages({
          title: 'Dolgozat', instructions: 'Utasítás '.repeat(40), showHeader: true, perPage, color, includeSolutions: true,
          theme: 'sky', footerLabel: 'Készült', tasks,
        }, measure, () => (color ? 'data:image/png;base64,AAAA' : null));
        checkPages(pages);
        expect(pages.length).toBe(Math.ceil(tasks.length / perPage) + 1);
      }
    }
  });

  it('az emojik képként kerülnek a lapra, a mínusz nagykötőjelként', () => {
    const pages = buildAlgebraWorksheetPages({
      title: 'T', instructions: '', showHeader: false, perPage: 2, color: true, includeSolutions: false, theme: 'purple', footerLabel: 'K',
      tasks: [task('bridge', 2, 'answer')],
    }, measure, (ch) => `data:image/png;base64,${ch.length}`);
    expect(pages[0].cmds.some((c) => c.k === 'image')).toBe(true);
    expect(texts(pages[0]).some((s) => /[\u{1F000}-\u{1FFFF}]/u.test(s))).toBe(false);
    expect(texts(pages[0]).some((s) => s.includes('–'))).toBe(true);
  });

  it('emoji-darabolás', () => {
    expect(splitEmoji('3🍎 + 2🪙')).toEqual([
      { text: '3', emoji: false }, { text: '🍎', emoji: true }, { text: ' + 2', emoji: false }, { text: '🪙', emoji: true },
    ]);
    expect(splitEmoji('🙋‍♂️ x').map((p) => p.emoji)).toEqual([true, false]);
  });
});

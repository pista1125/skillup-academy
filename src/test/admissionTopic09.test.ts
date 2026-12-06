import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { InlineMarkdown, LessonMarkdown } from '@/components/math/admission/lesson/LessonMarkdown';
import { admissionTopics } from '@/components/math/admission/registry';
import { haromszogVonalaiTopic } from '@/components/math/admission/topics/09-haromszogek-nevezetes-vonalai';
import {
  quizHaromszogVonalaiEasy,
  quizHaromszogVonalaiHard,
  quizHaromszogVonalaiMedium,
} from '@/components/math/admission/topics/09-haromszogek-nevezetes-vonalai/legacyQuizzes';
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
const TOPIC_DIR = resolve(ROOT, 'src/components/math/admission/topics/09-haromszogek-nevezetes-vonalai');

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
  expectedReadmeCheckmarks: number;
  quizPrefixes: Partial<Record<ExamType, string>>;
  expectedRequirements: {
    requirements8th: string;
    requirements6th: string;
    requirements9th: string;
  };
}

const SUBTOPICS_9_1_TO_9_6: SubtopicSpec[] = [
  {
    number: '9.1',
    folder: '01-szakaszfelezo-meroleges',
    id: 'a-hvon-felezo-meroleges',
    title: 'Szakaszfelező merőleges, a köré írt kör',
    shortTitle: 'Szakaszfelező merőleges',
    allowedLevels: ['6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 2,
    quizPrefixes: { '6-osztaly': 'szfm6-', '9-osztaly': 'szfm8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th:
        'A szakaszfelező merőleges szerkesztése körzővel és vonalzóval, a tulajdonsága: pontjai egyenlő távol vannak a szakasz két végpontjától.',
      requirements9th:
        'A szakaszfelező merőleges mint ponthalmaz, a három oldalfelező merőleges metszéspontja a köré írt kör középpontja; hol van a középpont hegyes-, derék- és tompaszögű háromszögben.',
    },
  },
  {
    number: '9.2',
    folder: '02-szogfelezo',
    id: 'a-hvon-szogfelezo',
    title: 'Szögfelező, a beírt kör',
    shortTitle: 'Szögfelező, beírt kör',
    allowedLevels: ['6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 2,
    quizPrefixes: { '6-osztaly': 'szgf6-', '9-osztaly': 'szgf8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th:
        'A szögfelező szerkesztése, a szögfelező két egyenlő részre osztja a szöget, egyszerű szögszámítás szögfelezővel.',
      requirements9th:
        'A szögfelező mint ponthalmaz (egyenlő távolság a szárak egyenesétől), a belső szögfelezők metszéspontja a beírt kör középpontja, szögszámítás szögfelezőkkel.',
    },
  },
  {
    number: '9.3',
    folder: '03-magassagvonal',
    id: 'a-hvon-nevezetes',
    title: 'Magasságvonal, magasságpont',
    shortTitle: 'Magasságvonal',
    allowedLevels: ['6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 2,
    quizPrefixes: { '6-osztaly': 'mag6-', '9-osztaly': 'mag8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th:
        'A háromszög magassága (merőleges a csúcsból a szemközti oldalra), magasság rajzolása, a magasság szerepe a területben.',
      requirements9th:
        'A magasságvonalak hegyes-, derék- és tompaszögű háromszögben, a magasságpont helye, magasság és terület kapcsolata.',
    },
  },
  {
    number: '9.4',
    folder: '04-sulyvonal',
    id: 'a-hvon-sulyvonal',
    title: 'Súlyvonal, súlypont',
    shortTitle: 'Súlyvonal, súlypont',
    allowedLevels: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'suly8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th: '',
      requirements9th:
        'A súlyvonal (csúcsot a szemközti oldal felezőpontjával összekötő szakasz), a súlypont harmadolja a súlyvonalakat, a súlyvonal két egyenlő területű részre osztja a háromszöget.',
    },
  },
  {
    number: '9.5',
    folder: '05-kozepvonal',
    id: 'a-hvon-kozepvonal',
    title: 'Középvonal',
    shortTitle: 'Középvonal',
    allowedLevels: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'kozv8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th: '',
      requirements9th:
        'A háromszög középvonala párhuzamos a harmadik oldallal és fele akkora; a középvonalak négy egybevágó háromszögre bontják a háromszöget.',
    },
  },
  {
    number: '9.6',
    folder: '06-kulonleges-haromszogek',
    id: 'a-hvon-kulonleges',
    title: 'Nevezetes vonalak különleges háromszögekben',
    shortTitle: 'Különleges háromszögek',
    allowedLevels: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'kuh8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th: '',
      requirements9th:
        'Egyenlő szárú, egyenlő oldalú és derékszögű háromszögben egybeeső nevezetes vonalak (a szimmetriatengely egyben magasság, súlyvonal és szögfelező), következtetések és szögszámítás ezekből.',
    },
  },
];

const figureModules = import.meta.glob<Record<string, unknown>>(
  '../components/math/admission/topics/09-haromszogek-nevezetes-vonalai/*/figures.tsx',
  { eager: true },
);

function assertSvgLayoutAndUnderscoreFree(html: string, context: string) {
  for (const textMatch of html.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/gi)) {
    const plainText = textMatch[1].replace(/<[^>]+>/g, '');
    expect(
      plainText,
      `${context}: az SVG <text> elem szó szerinti '_' karaktert tartalmaz (használj <tspan>-t alsó indexhez): "${plainText}"`,
    ).not.toContain('_');
  }

  const vbMatch = html.match(/<svg\b[^>]*\bviewBox\s*=\s*"([^"]+)"/i);
  expect(vbMatch, `${context}: az <svg> elemnek kötelező a viewBox attribútum`).toBeTruthy();
  const vbNums = (vbMatch![1].match(/[+-]?\d+(?:\.\d+)?/g) ?? []).map(Number);
  expect(vbNums.length, `${context}: érvénytelen viewBox="${vbMatch![1]}"`).toBe(4);
  const [, minY, , vbHeight] = vbNums;
  const maxY = minY + vbHeight;

  for (const lineMatch of html.matchAll(/<line\b([^>]*?)\/?>/gi)) {
    const attrs = lineMatch[1];
    for (const attrName of ['y1', 'y2'] as const) {
      const m = attrs.match(new RegExp(`(?:^|\\s)${attrName}\\s*=\\s*"([^"]+)"`, 'i'));
      if (!m) continue;
      const val = Number.parseFloat(m[1]);
      expect(
        val >= minY && val <= maxY,
        `${context}: <line> ${attrName}=${val} kilóg a viewBox [${minY}..${maxY}] tartományból (${lineMatch[0]})`,
      ).toBe(true);
    }
  }

  for (const circleMatch of html.matchAll(/<circle\b([^>]*?)\/?>/gi)) {
    const attrs = circleMatch[1];
    const m = attrs.match(/(?:^|\s)cy\s*=\s*"([^"]+)"/i);
    if (!m) continue;
    const val = Number.parseFloat(m[1]);
    expect(
      val >= minY && val <= maxY,
      `${context}: <circle> cy=${val} kilóg a viewBox [${minY}..${maxY}] tartományból (${circleMatch[0]})`,
    ).toBe(true);
  }

  for (const textTagMatch of html.matchAll(/<text\b([^>]*?)>/gi)) {
    const attrs = textTagMatch[1];
    const m = attrs.match(/(?:^|\s)y\s*=\s*"([^"]+)"/i);
    if (!m) continue;
    const val = Number.parseFloat(m[1]);
    expect(
      val >= minY && val <= maxY,
      `${context}: <text> y=${val} kilóg a viewBox [${minY}..${maxY}] tartományból (${textTagMatch[0]})`,
    ).toBe(true);
  }
}

function assertValidSvg(node: ReactNode, context: string): string {
  expect(isValidElement(node), `${context}: figure nem érvényes React elem`).toBe(true);
  const html = renderToStaticMarkup(node as ReactElement);
  expect(html, `${context}: renderelt ábra nem tartalmaz <svg elemet`).toMatch(/<svg[\s>]/);
  expect(html, `${context}: renderelt ábra nem tartalmaz </svg> zárótagot`).toContain('</svg>');
  expect(html, `${context}: renderelt ábra 'NaN' értéket tartalmaz`).not.toMatch(/\bNaN\b/);
  expect(html, `${context}: renderelt ábra 'undefined' értéket tartalmaz`).not.toMatch(/\bundefined\b/);
  const visibleText = extractSvgText(html);
  expect(visibleText, `${context}: nyers '$' az SVG szövegében vagy aria-label-jében`).not.toContain('$');
  assertSvgLayoutAndUnderscoreFree(html, context);
  return html;
}

function parsePointsAttr(pointsRaw: string): [number, number][] {
  const nums = (pointsRaw.match(/[+-]?\d+(?:\.\d+)?/g) ?? []).map(Number);
  const pts: [number, number][] = [];
  for (let i = 0; i + 1 < nums.length; i += 2) {
    pts.push([nums[i], nums[i + 1]]);
  }
  return pts;
}

function parseSimpleLinePathPoints(d: string): [number, number][] | null {
  if (/[ACQSTacqs]/.test(d)) return null;
  const nums = (d.match(/[+-]?\d+(?:\.\d+)?/g) ?? []).map(Number);
  if (nums.length < 6 || nums.length % 2 !== 0) return null;
  const pts: [number, number][] = [];
  for (let i = 0; i + 1 < nums.length; i += 2) {
    pts.push([nums[i], nums[i + 1]]);
  }
  return pts;
}

function maxEdgeLength(pts: [number, number][]): number {
  let maxLen = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    maxLen = Math.max(maxLen, Math.hypot(x2 - x1, y2 - y1));
  }
  return maxLen;
}

function isTinySquareCornerMark(pts: [number, number][], attrs: string): boolean {
  if (pts.length !== 4) return false;
  if (!/\bfill\s*=\s*"none"/i.test(attrs)) return false;
  const edges = pts.map(([x1, y1], idx) => {
    const [x2, y2] = pts[(idx + 1) % 4];
    return Math.hypot(x2 - x1, y2 - y1);
  });
  const maxE = Math.max(...edges);
  const minE = Math.min(...edges);
  return maxE > 0 && maxE <= 20 && Math.abs(maxE - minE) <= 1.5;
}

/**
 * Magyar derékszög-szabály ellenőrzése renderelt SVG HTML-ben:
 *  - Tilos kis (<=24×24) vagy elforgatott <rect> elem, és tilos kis négyzet alakú <polygon>/<path> sarokjelölés.
 *  - Minden [data-right-angle="mark"] csoportnak tartalmaznia kell negyedkörívet (<path d="... A ...">) és azon belüli pontot (<circle>).
 * Visszaadja a talált [data-right-angle="mark"] jelölések számát.
 */
function assertHungarianRightAnglesInSvgHtml(html: string, context: string): number {
  const rectTags = [...html.matchAll(/<rect\b([^>]*?)\/?>/gi)];
  for (const match of rectTags) {
    const attrs = match[1];
    expect(
      attrs,
      `${context}: elforgatott <rect> tilos a 9. témakör SVG-ábráiban (${match[0]})`,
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
      `${context}: kis négyzet/téglalap <rect> (${width}×${height}) tilos; használj RightAngleMark jelölést (${match[0]})`,
    ).toBe(false);
  }

  for (const polyMatch of html.matchAll(/<polygon\b([^>]*?)\/?>/gi)) {
    const attrs = polyMatch[1];
    const ptsMatch = attrs.match(/\bpoints\s*=\s*"([^"]+)"/i);
    if (ptsMatch) {
      const pts = parsePointsAttr(ptsMatch[1]);
      expect(
        isTinySquareCornerMark(pts, attrs),
        `${context}: négyzet alakú derékszög-sarokjelölés tilos (<polygon ${attrs}>); használj data-right-angle="mark"-ot`,
      ).toBe(false);
    }
  }

  for (const pathMatch of html.matchAll(/<path\b([^>]*?)\/?>/gi)) {
    const attrs = pathMatch[1];
    const dMatch = attrs.match(/\bd\s*=\s*"([^"]+)"/i);
    if (dMatch) {
      const pts = parseSimpleLinePathPoints(dMatch[1]);
      if (pts) {
        expect(
          isTinySquareCornerMark(pts, attrs),
          `${context}: négyzet alakú derékszög-sarokjelölés tilos (<path d="${dMatch[1]}">); használj data-right-angle="mark"-ot`,
        ).toBe(false);
      }
    }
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
    const sweep = Number.parseInt(arcMatch![6], 10);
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

    const circleMatch = inner.match(/<circle\b([^>]*)\/?>/i);
    expect(
      circleMatch,
      `${context}: a data-right-angle="mark" elemnek tartalmaznia kell egy középponti <circle> pontot`,
    ).toBeTruthy();

    const cxMatch = circleMatch![1].match(/\bcx\s*=\s*"([^"]+)"/i);
    const cyMatch = circleMatch![1].match(/\bcy\s*=\s*"([^"]+)"/i);
    const dotX = cxMatch ? Number.parseFloat(cxMatch[1]) : Number.NaN;
    const dotY = cyMatch ? Number.parseFloat(cyMatch[1]) : Number.NaN;
    expect(
      Number.isFinite(dotX) && Number.isFinite(dotY),
      `${context}: érvénytelen középponti pont koordináták a derékszög-jelölésben (${circleMatch![0]})`,
    ).toBe(true);

    // A csúcs (vx, vy) visszaállítása az ív végpontjaiból, a sugárból és a sweep irányából
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const h = Math.sqrt(Math.max(0, rx * rx - (chord / 2) * (chord / 2)));
    const px = -dy / (chord || 1);
    const py = dx / (chord || 1);
    const cAx = mx + h * px;
    const cAy = my + h * py;
    const cBx = mx - h * px;
    const cBy = my - h * py;
    const sweepA = (x1 - cAx) * (y2 - cAy) - (y1 - cAy) * (x2 - cAx) >= 0 ? 1 : 0;
    const vx = sweepA === sweep ? cAx : cBx;
    const vy = sweepA === sweep ? cAy : cBy;

    const nux = (x1 - vx) / rx;
    const nuy = (y1 - vy) / rx;
    const nwx = (x2 - vx) / rx;
    const nwy = (y2 - vy) / rx;
    const relX = dotX - vx;
    const relY = dotY - vy;
    expect(
      relX * nux + relY * nuy,
      `${context}: a derékszög-jelölés pontja (${dotX}, ${dotY}) kívül esik az 1. száron`,
    ).toBeGreaterThan(0);
    expect(
      relX * nwx + relY * nwy,
      `${context}: a derékszög-jelölés pontja (${dotX}, ${dotY}) kívül esik a 2. száron`,
    ).toBeGreaterThan(0);
    expect(
      Math.hypot(relX, relY),
      `${context}: a derékszög-jelölés pontja (${dotX}, ${dotY}) a negyedköríven kívülre került`,
    ).toBeLessThan(rx);
  }

  return rightAngleGroups.length;
}

/**
 * Szigorú nyílmentességi szabály a 9. témakör renderelt SVG-ábráira:
 * egyenesek, félegyenesek és nevezetes vonalak végén tilos mindenféle nyílhegy!
 */
function assertArrowFreeTopic09SvgHtml(html: string, context: string) {
  expect(html, `${context}: <marker tilos a 9. témakör SVG-iben`).not.toMatch(/<marker\b/i);
  expect(html, `${context}: marker-end tilos a 9. témakör SVG-iben`).not.toMatch(/\bmarker-end\s*=/i);
  expect(html, `${context}: marker-start tilos a 9. témakör SVG-iben`).not.toMatch(/\bmarker-start\s*=/i);
  expect(html, `${context}: marker-mid tilos a 9. témakör SVG-iben`).not.toMatch(/\bmarker-mid\s*=/i);
  expect(
    html,
    `${context}: orient="auto-start-reverse" tilos a 9. témakör SVG-iben`,
  ).not.toMatch(/\borient\s*=\s*["']auto-start-reverse["']/i);

  // Kézi háromszögletű nyílhegyek (<polygon> vagy zárt 3 csúcsú <path>, max élhossz <= 16 px) tiltása
  for (const polyMatch of html.matchAll(/<polygon\b([^>]*?)\/?>/gi)) {
    const ptsMatch = polyMatch[1].match(/\bpoints\s*=\s*"([^"]+)"/i);
    if (!ptsMatch) continue;
    const pts = parsePointsAttr(ptsMatch[1]);
    if (pts.length === 3) {
      const maxE = maxEdgeLength(pts);
      expect(
        maxE,
        `${context}: kis 3 csúcsú <polygon> (max élhossz: ${maxE.toFixed(1)} px) nyílhegynek tűnik; nyíl tilos a 9. témakörben (${polyMatch[0]})`,
      ).toBeGreaterThan(16);
    }
  }

  for (const pathMatch of html.matchAll(/<path\b([^>]*?)\/?>/gi)) {
    const dMatch = pathMatch[1].match(/\bd\s*=\s*"([^"]+)"/i);
    if (!dMatch) continue;
    const pts = parseSimpleLinePathPoints(dMatch[1]);
    if (pts && pts.length === 3) {
      const maxE = maxEdgeLength(pts);
      expect(
        maxE,
        `${context}: kis 3 csúcsú <path> (max élhossz: ${maxE.toFixed(1)} px) nyílhegynek tűnik; nyíl tilos a 9. témakörben (${pathMatch[0]})`,
      ).toBeGreaterThan(16);
    }
  }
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
        `${folder}/figures.tsx: kis <rect> (${w}×${h}) tilos; használj RightAngleMark jelölést`,
      ).toBe(false);
    }
  }

  expect(stripped, `${folder}/figures.tsx: <marker tilos a 9. témakörben`).not.toMatch(/<marker\b/);
  expect(stripped, `${folder}/figures.tsx: markerEnd / marker-end tilos a 9. témakörben`).not.toMatch(
    /\bmarker(?:End|-end)\b/,
  );
  expect(stripped, `${folder}/figures.tsx: markerStart / marker-start tilos a 9. témakörben`).not.toMatch(
    /\bmarker(?:Start|-start)\b/,
  );
  expect(stripped, `${folder}/figures.tsx: markerMid / marker-mid tilos a 9. témakörben`).not.toMatch(
    /\bmarker(?:Mid|-mid)\b/,
  );
  expect(
    stripped,
    `${folder}/figures.tsx: orient="auto-start-reverse" tilos a 9. témakörben`,
  ).not.toMatch(/\borient\s*=\s*["']auto-start-reverse["']/);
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
  for (const sub of haromszogVonalaiTopic.subtopics) {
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

function normalizeMathOption(opt: string): string {
  const stripped = opt
    .replace(/\$+/g, '')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')
    .replace(/\{,\}/g, '.')
    .replace(/,/g, '.')
    .replace(/\\;/g, ' ')
    .replace(/\\,/g, ' ')
    .replace(/\^\\circ/g, '°')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
  const frac = stripped.match(/^([+-]?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
  if (frac) {
    const den = Number(frac[2]);
    if (den !== 0) return String(Number(frac[1]) / den);
  }
  const fracWithUnit = stripped.match(/^([+-]?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*(.+)$/);
  if (fracWithUnit) {
    const den = Number(fracWithUnit[2]);
    if (den !== 0) return `${Number(fracWithUnit[1]) / den} ${fracWithUnit[3].trim()}`;
  }
  return stripped.replace(/(\d)\s+(cm|mm|m|dm|°)/g, '$1$2');
}

describe('9. Háromszögek nevezetes vonalai (9.1–9.6) – témakör teljesség és integráció', () => {
  it('mind a 6 altéma aktív, sorrendjük és azonosítóik pontosak (beleértve a-hvon-nevezetes), egyik sem comingSoon', () => {
    expect(haromszogVonalaiTopic.id).toBe('a-haromszog-vonalai');
    expect(haromszogVonalaiTopic.subtopics).toHaveLength(6);
    expect(haromszogVonalaiTopic.subtopics.map((s) => s.id)).toEqual(SUBTOPICS_9_1_TO_9_6.map((s) => s.id));
    expect(haromszogVonalaiTopic.subtopics[2].id).toBe('a-hvon-nevezetes');

    for (const sub of haromszogVonalaiTopic.subtopics) {
      expect(sub.comingSoon, `${sub.id} még comingSoon!`).toBeUndefined();
      expect(hasContent(sub), `${sub.id} hasContent(sub) === false`).toBe(true);
    }
  });

  it('a README.md és az admissionSearchCatalog.json frissítve van a 9.1–9.6 altémákra', () => {
    const readme = readFileSync(resolve(TOPIC_DIR, 'README.md'), 'utf8');
    expect(readme.toLowerCase(), 'README.md sehol sem tartalmazhat "hamarosan" szöveget').not.toContain('hamarosan');

    for (const spec of SUBTOPICS_9_1_TO_9_6) {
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

    const topic9Catalog = catalog.find((t) => t.id === 'a-haromszog-vonalai');
    expect(topic9Catalog).toBeDefined();
    expect(topic9Catalog!.subtopics).toHaveLength(6);
    expect(topic9Catalog!.subtopics.map((s) => s.id)).toEqual(SUBTOPICS_9_1_TO_9_6.map((s) => s.id));

    for (const spec of SUBTOPICS_9_1_TO_9_6) {
      const entry = topic9Catalog!.subtopics.find((s) => s.id === spec.id);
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

  it('a 9. témakör összesen 270 kvízkérdést tartalmaz (9 × 30), és minden ID egyedi a teljes felvételi rendszerben és a legacyQuizzes.ts-ben is', () => {
    const seenInTopic9 = new Map<string, string>();
    const otherIds = new Map<string, string>();
    const duplicates: string[] = [];

    for (const topic of admissionTopics) {
      if (topic.id === haromszogVonalaiTopic.id) continue;
      for (const sub of topic.subtopics) {
        for (const item of collectAllQuestionIdsFromSubtopic(sub)) {
          if (!otherIds.has(item.id)) {
            otherIds.set(item.id, `${topic.id}/${item.source}`);
          }
        }
      }
    }

    for (const [legacyName, legacyList] of [
      ['legacyQuizzes/easy', quizHaromszogVonalaiEasy],
      ['legacyQuizzes/medium', quizHaromszogVonalaiMedium],
      ['legacyQuizzes/hard', quizHaromszogVonalaiHard],
    ] as const) {
      for (const q of legacyList) {
        if (!otherIds.has(q.id)) {
          otherIds.set(q.id, `09-haromszogek-nevezetes-vonalai/${legacyName}`);
        }
      }
    }

    let totalTopic9Questions = 0;
    for (const sub of haromszogVonalaiTopic.subtopics) {
      const ids = collectAllQuestionIdsFromSubtopic(sub);
      totalTopic9Questions += ids.length;
      for (const item of ids) {
        const prevInTopic9 = seenInTopic9.get(item.id);
        if (prevInTopic9) {
          duplicates.push(`${item.id}: ${prevInTopic9} vs ${item.source}`);
        } else {
          seenInTopic9.set(item.id, item.source);
        }
        const collisionInOther = otherIds.get(item.id);
        if (collisionInOther) {
          duplicates.push(`${item.id}: ${item.source} vs ${collisionInOther}`);
        }
      }
    }

    expect(totalTopic9Questions, 'a 9. témakörben pontosan 9 × 30 = 270 kvízkérdésnek kell lennie').toBe(270);
    expect(duplicates, `Ütköző kvíz-azonosítók a 9. témakörben: ${duplicates.join('; ')}`).toEqual([]);
  });
});

describe.each(SUBTOPICS_9_1_TO_9_6)('$number $title ($folder) – elfogadási ellenőrzés', (spec) => {
  const sub = haromszogVonalaiTopic.subtopics.find((s) => s.id === spec.id)!;
  const subDir = resolve(TOPIC_DIR, spec.folder);

  it('metaadatok, levels, requirements* és fájlszerkezet pontosak (4. osztályos szint nincs)', () => {
    expect(sub, `${spec.id} hiányzik a haromszogVonalaiTopic.subtopics tömbből`).toBeDefined();
    expect(sub.title).toBe(spec.title);
    expect(sub.shortTitle).toBe(spec.shortTitle);
    expect(sub.level).toBe(0);
    expect(sub.comingSoon).toBeUndefined();

    expect(sub.levels).toEqual(spec.allowedLevels);
    expect(sub.levels).not.toContain('8-osztaly');

    expect(sub.requirements8th).toBe(spec.expectedRequirements.requirements8th);
    expect(sub.requirements6th).toBe(spec.expectedRequirements.requirements6th);
    expect(sub.requirements9th).toBe(spec.expectedRequirements.requirements9th);
    expect(sub.requirements8th).toBe('');

    if (spec.allowedLevels.includes('6-osztaly')) {
      expect(sub.requirements6th.trim().length).toBeGreaterThan(0);
    } else {
      expect(sub.requirements6th).toBe('');
    }
    expect(sub.requirements9th.trim().length).toBeGreaterThan(0);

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

  it('figures.tsx >= 4 SVG-komponenst exportál, és minden SVG megfelel a magyar derékszög- és szigorú nyílmentességi szabálynak', () => {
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
      assertArrowFreeTopic09SvgHtml(html, item.label);
    }

    if (sub.practiceQuiz) {
      for (const [level, quiz] of Object.entries(sub.practiceQuiz)) {
        if (!quiz) continue;
        for (const diff of ['easy', 'medium', 'hard'] as const) {
          quiz[diff].forEach((q) => {
            if (q.figure !== undefined) {
              const label = `${spec.folder}/${level}/${q.id}`;
              const html = assertValidSvg(q.figure, label);
              totalRightAngleMarks += assertHungarianRightAnglesInSvgHtml(html, label);
              assertArrowFreeTopic09SvgHtml(html, label);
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

    for (const b of lesson) {
      expect(b.levels ?? [], `${spec.folder}/theory.tsx: tiltott '8-osztaly' szint`).not.toContain('8-osztaly');
      if (!spec.allowedLevels.includes('6-osztaly')) {
        expect(b.levels ?? [], `${spec.folder}/theory.tsx: tiltott '6-osztaly' szint`).not.toContain('6-osztaly');
      }
    }

    for (const exam of spec.allowedLevels) {
      const visible = lesson.filter((b) => isForLevel(b.levels, exam));
      const sections = visible.filter((b): b is Extract<LessonBlock, { type: 'section' }> => b.type === 'section');
      const summaries = visible.filter((b): b is Extract<LessonBlock, { type: 'summary' }> => b.type === 'summary');
      const checks = visible.filter((b): b is Extract<LessonBlock, { type: 'check' }> => b.type === 'check');
      const figures = visible.filter((b) => b.type === 'figure');

      expect(sections.length, `${spec.folder}/${exam}: legalább 3 látható section blokk kell`).toBeGreaterThanOrEqual(3);
      const sectionTitles = sections.map((s) => s.title.trim());
      expect(sectionTitles.every((t) => t.length > 0), `${spec.folder}/${exam}: üres section cím`).toBe(true);
      expect(new Set(sectionTitles).size, `${spec.folder}/${exam}: egyedi section címek kellenek`).toBe(sectionTitles.length);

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
        expect(Number.isInteger(q.correct)).toBe(true);
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(q.options.length);
      }

      expect(figures.length, `${spec.folder}/${exam}: legalább 1 látható figure blokk kell a theory.tsx-ben`).toBeGreaterThanOrEqual(1);

      const lastVisible = visible[visible.length - 1];
      expect(lastVisible?.type, `${spec.folder}/${exam}: a theory.tsx végén link blokknak kell lennie`).toBe('link');
      if (lastVisible?.type === 'link') {
        expect(lastVisible.target, `${spec.folder}/${exam}: záró link target === 'examples' kell`).toBe('examples');
        expect(lastVisible.body.trim().length).toBeGreaterThan(0);
      }
    }

    assertCleanLessonBlocksMarkdown(lesson, `${spec.folder}/theory.tsx`);
  });

  it('examples.tsx szerkezeti invariánsok: exam-focus, 1/2/3 nehézség, basedOn és exam-task pontösszeg', () => {
    expect(sub.workedExamples, `${spec.folder}: workedExamples hiányzik`).toBeDefined();
    const examples = sub.workedExamples!;
    const lesson = sub.lesson!;
    expect(examples.length).toBeGreaterThan(0);

    for (const b of examples) {
      expect(b.levels ?? [], `${spec.folder}/examples.tsx: tiltott '8-osztaly' szint`).not.toContain('8-osztaly');
      if (!spec.allowedLevels.includes('6-osztaly')) {
        expect(b.levels ?? [], `${spec.folder}/examples.tsx: tiltott '6-osztaly' szint`).not.toContain('6-osztaly');
      }
    }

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
        expect(task.steps.length).toBeGreaterThanOrEqual(1);
        expect(task.answer.trim().length).toBeGreaterThan(0);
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

  it('practiceQuiz minden engedélyezett szinten 10+10+10 kérdést, pontos ID-t, 4 egyedi opciót és >=3 egyedi cheatSheet-et tartalmaz', () => {
    for (const exam of spec.allowedLevels) {
      const quiz: PracticeQuizSet | undefined = sub.practiceQuiz?.[exam];
      expect(quiz, `${spec.folder}/${exam}: hiányzik a practiceQuiz`).toBeDefined();
      const expectedPrefix = spec.quizPrefixes[exam]!;

      for (const diff of ['easy', 'medium', 'hard'] as const) {
        const list: PracticeQuestion[] = quiz![diff];
        expect(list, `${spec.folder}/${exam}/${diff}: pontosan 10 kérdés kell`).toHaveLength(10);
        const diffCode = diff === 'easy' ? 'e' : diff === 'medium' ? 'm' : 'h';
        const idPattern = new RegExp(`^${expectedPrefix}${diffCode}-(?:[1-9]|10)$`);

        for (const q of list) {
          expect(q.id.startsWith(expectedPrefix), `${spec.folder}/${exam}/${diff}: hibás ID előtag (${q.id}, várt: ${expectedPrefix})`).toBe(true);
          expect(q.id, `${spec.folder}/${exam}/${diff}: hibás ID formátum (${q.id})`).toMatch(idPattern);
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
          expect(
            new Set(q.options.map(normalizeMathOption)).size,
            `${q.id}: matematikailag ekvivalens válaszopciók: ${JSON.stringify(q.options)}`,
          ).toBe(4);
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

const FORBIDDEN_GRADE_6_TERMS = [
  'thalész',
  'köré írt kör',
  'körülírt kör',
  'beírt kör',
  'beírható kör',
  'magasságpont',
  'súlyvonal',
  'súlypont',
  'középvonal',
  'euler-egyenes',
  'szögfelező-tétel',
  'pitagorasz',
  'négyzetgyök',
  'hasonlóság',
  'vektor',
  'koordináta',
];

const TOPIC_10_AREA_DRILL_PATTERNS: { label: string; regex: RegExp }[] = [
  {
    label: 'T = (a · m_a) / 2 területképlet',
    regex: /\bT\s*=\s*(?:\\frac\{[^}]*m_[a-z]|[^.\n]*\\cdot\s*m_[a-z]\s*\/\s*2)/i,
  },
  {
    label: 'm_a / 2 területképlet',
    regex: /\\frac\{[a-z]\s*\\cdot\s*m_[a-z]\}\{2\}/i,
  },
  {
    label: 'négyszög-területképlet (trapéz/paralelogramma/deltoid/rombusz)',
    regex: /(?:trapéz|paralelogramma|deltoid|rombusz)\s+terület(?:e|ének|ét|képlet)/i,
  },
  {
    label: 'háromszög területének kiszámítására irányuló feladat',
    regex: /(?:számítsd|számold|határozd|add)\s+(?:ki|meg)[^.?!\n]{0,60}területét/i,
  },
  {
    label: 'konkrét cm² területérték (10. témakörös területszámítás)',
    regex: /\d+(?:[.,]|\{,\})?\d*\s*(?:\\text\{\s*cm\s*\}\^2|cm²|cm\^2)/i,
  },
];

const QUIZ_FIGURE_NO_LEAKAGE_CASES: {
  id: string;
  forbidden: string[];
  required?: string[];
  forbidRightAngleMark?: boolean;
  maxRightAngleMarks?: number;
}[] = [
  // 9.1 Szakaszfelező merőleges, a köré írt kör
  { id: 'szfm8-m-10', forbidden: ['B-hez közelebbi'] },
  // 9.2 Szögfelező, a beírt kör
  { id: 'szgf8-e-4', forbidden: ['PT2 = 3,8', 'PT₂ = 3,8', 'PT2 = 3.8', 'PT₂ = 3.8'], required: ['?'] },
  { id: 'szgf8-e-6', forbidden: ['90°', '90', 'merőleges'], forbidRightAngleMark: true },
  { id: 'szgf8-e-7', forbidden: ['120°', '120'], required: ['?'] },
  // 9.3 Magasságvonal, magasságpont
  { id: 'mag6-e-2', forbidden: ['90°', '90', 'derékszög'], forbidRightAngleMark: true },
  { id: 'mag8-e-10', forbidden: ['116°', '116'], required: ['?'] },
  // 9.4 Súlyvonal, súlypont
  { id: 'suly8-e-1', forbidden: ['súlyvonal', 'Súlyvonal'], required: ['?'] },
  { id: 'suly8-e-5', forbidden: ['8 cm', '4 cm'], required: ['?'] },
  // 9.5 Középvonal
  { id: 'kozv8-m-1', forbidden: ['CFbFa = 58°', '58° és 58°'], required: ['?'] },
  { id: 'kozv8-m-4', forbidden: ['90°', '90', 'merőleges'], maxRightAngleMarks: 1 },
  // 9.6 Nevezetes vonalak különleges háromszögekben
  { id: 'kuh8-e-5', forbidden: ['7 cm'], required: ['?'] },
  { id: 'kuh8-e-6', forbidden: ['3 cm'], required: ['?'] },
  { id: 'kuh8-e-8', forbidden: ['34°', '34'], required: ['?'] },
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

describe('9. témakör – regressziós ellenőrzések (évfolyam-elszigetelés, témahatárok és kvízábra-szivárgás)', () => {
  it.each(['a-hvon-felezo-meroleges', 'a-hvon-szogfelezo', 'a-hvon-nevezetes'])(
    '%s (6-osztaly / 6. o.): nem tartalmaz 8.-os vagy tiltott fogalmakat',
    (subId) => {
      const sub = haromszogVonalaiTopic.subtopics.find((s) => s.id === subId)!;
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

  it.each(SUBTOPICS_9_1_TO_9_6)(
    '$number $id: a teljes altéma betartja a 10. témakör (területszámítás) határát',
    (spec) => {
      const sub = haromszogVonalaiTopic.subtopics.find((s) => s.id === spec.id)!;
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

      const violations: string[] = [];
      for (const entry of entries) {
        for (const pat of TOPIC_10_AREA_DRILL_PATTERNS) {
          if (pat.regex.test(entry.text)) {
            violations.push(`${entry.label} (${pat.label}): "${entry.text}"`);
          }
        }
      }

      expect(violations, `${spec.id} 10. témakör határsértések: ${violations.join('; ')}`).toEqual([]);
    },
  );

  it('a kvízkérdések SVG-ábrái nem tartalmaznak nyers $-t vagy NaN/undefined értéket, nem szivárogtatják ki a 90°-os választ, és az ábra nélküli kérdések önállóak', () => {
    const missingFigureRefs: string[] = [];
    const rightAngleLeaks: string[] = [];

    for (const sub of haromszogVonalaiTopic.subtopics) {
      if (!sub.practiceQuiz) continue;
      for (const [level, quiz] of Object.entries(sub.practiceQuiz)) {
        if (!quiz) continue;
        for (const diff of ['easy', 'medium', 'hard'] as const) {
          for (const q of quiz[diff]) {
            if (q.figure === undefined) {
              if (
                /\b(az|a fenti|az előző)\s+ábrá(?!zol)/i.test(q.question) ||
                /\b(az|a fenti|az előző)\s+ábra\b/i.test(q.question) ||
                /\baz\s+alábbi\s+ábr[aá]/i.test(q.question) ||
                /előző feladat/i.test(q.question)
              ) {
                missingFigureRefs.push(`${sub.id}/${level}/${q.id}: "${q.question}"`);
              }
              continue;
            }
            const html = assertValidSvg(q.figure, `${sub.id}/${level}/${q.id}`);

            const asksPerpOr90 =
              /(?:merőleges(?:ek)?-e|milyen szöget zár(?:nak)? be|mekkora (?:a )?szög(?:et zár|ben)|hány fokos szög(?:ben|et))/i.test(
                q.question,
              ) &&
              !/derékszögű háromszög/i.test(q.question);
            const correctOpt = q.options[q.correctAnswer] ?? '';
            const answerIs90 = /90\s*\^?\\circ|90°|\bmerőleges\b|\bderékszög\b/i.test(correctOpt);
            if (asksPerpOr90 && answerIs90 && html.includes('data-right-angle="mark"')) {
              rightAngleLeaks.push(`${sub.id}/${level}/${q.id}: "${q.question}" -> "${correctOpt}"`);
            }
          }
        }
      }
    }

    expect(
      missingFigureRefs,
      `Ábra nélküli kvízkérdés hiányzó ábrára vagy előző feladatra hivatkozik: ${missingFigureRefs.join('; ')}`,
    ).toEqual([]);
    expect(
      rightAngleLeaks,
      `A kvízábra derékszög-jelöléssel (data-right-angle="mark") szivárogtatja a 90°-os/merőleges választ: ${rightAngleLeaks.join('; ')}`,
    ).toEqual([]);
  });

  it.each(QUIZ_FIGURE_NO_LEAKAGE_CASES)(
    'a $id kvízkérdés SVG-ábrája nem szivárogtatja ki a választ és megfelel az ábrakonzisztencia-ellenőrzésnek',
    ({ id, forbidden, required, forbidRightAngleMark, maxRightAngleMarks }) => {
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
      if (required) {
        for (const token of required) {
          expect(
            visibleText,
            `${id}: a renderelt SVG szövegnek tartalmaznia kell a(z) "${token}" jelölőt`,
          ).toContain(token);
        }
      }
      if (forbidRightAngleMark) {
        expect(
          html,
          `${id}: a renderelt SVG nem rajzolhat derékszög-jelölést (data-right-angle="mark"), ha a kérdés a 90°-os szögre kérdez rá`,
        ).not.toContain('data-right-angle="mark"');
      }
      if (maxRightAngleMarks !== undefined) {
        const markCount = (html.match(/data-right-angle="mark"/g) ?? []).length;
        expect(
          markCount,
          `${id}: a renderelt SVG legfeljebb ${maxRightAngleMarks} db data-right-angle="mark" jelölést tartalmazhat (kapott: ${markCount})`,
        ).toBeLessThanOrEqual(maxRightAngleMarks);
      }
    },
  );

  it('szfm8-m-10: a Q pont az A végponthoz közelebbi oldalon szerepel a szövegnek megfelelően', () => {
    const q = findQuizQuestionById('szfm8-m-10');
    expect(q, 'szfm8-m-10 nem található').toBeDefined();
    expect(q!.figure, 'szfm8-m-10 ábrája hiányzik').toBeDefined();
    const html = renderToStaticMarkup(q!.figure as ReactElement);
    const aTextMatch = html.match(/<text\b[^>]*\bx\s*=\s*"([^"]+)"[^>]*>\s*A\s*<\/text>/);
    const bTextMatch = html.match(/<text\b[^>]*\bx\s*=\s*"([^"]+)"[^>]*>\s*B\s*<\/text>/);
    const qTextMatch = html.match(/<text\b[^>]*\bx\s*=\s*"([^"]+)"[^>]*>\s*Q\s*<\/text>/);
    expect(aTextMatch && bTextMatch && qTextMatch, 'szfm8-m-10: A, B, Q címkéknek szerepelniük kell az SVG-ben').toBeTruthy();
    const ax = Number.parseFloat(aTextMatch![1]);
    const bx = Number.parseFloat(bTextMatch![1]);
    const qx = Number.parseFloat(qTextMatch![1]);
    expect(
      Math.abs(qx - ax),
      `szfm8-m-10: a Q pont (x=${qx}) közelebb legyen az A-hoz (x=${ax}), mint a B-hez (x=${bx})`,
    ).toBeLessThan(Math.abs(qx - bx));
  });
});

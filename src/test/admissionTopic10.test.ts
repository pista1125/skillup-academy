import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { InlineMarkdown, LessonMarkdown } from '@/components/math/admission/lesson/LessonMarkdown';
import { admissionTopics } from '@/components/math/admission/registry';
import { meresTopic } from '@/components/math/admission/topics/10-meres-terulet-terfogat';
import {
  quizMeresEasy,
  quizMeresHard,
  quizMeresMedium,
} from '@/components/math/admission/topics/10-meres-terulet-terfogat/legacyQuizzes';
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
const TOPIC_DIR = resolve(ROOT, 'src/components/math/admission/topics/10-meres-terulet-terfogat');

const QUIZ_FILE_BY_LEVEL: Record<ExamType, string> = {
  '8-osztaly': 'quiz/negyedik.tsx',
  '6-osztaly': 'quiz/hatodik.tsx',
  '9-osztaly': 'quiz/nyolcadik.tsx',
};

type ArrowPolicy = 'conversion-only' | 'conversion-and-timeline' | 'forbidden';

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
  expectedRequirements: {
    requirements8th: string;
    requirements6th: string;
    requirements9th: string;
  };
  requireRightAngleMark: boolean;
  arrowPolicy: ArrowPolicy;
}

const SUBTOPICS_10_1_TO_10_9: SubtopicSpec[] = [
  {
    number: '10.1',
    folder: '01-mertekegysegek',
    id: 'a-mer-mertkegységek',
    title: 'Hosszúság, tömeg, űrtartalom: mértékegységek és átváltás',
    shortTitle: 'Mértékegységek, átváltás',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'mert4-', '6-osztaly': 'mert6-', '9-osztaly': 'mert8-' },
    expectedRequirements: {
      requirements8th:
        'A hosszúság (mm, cm, dm, m, km), a tömeg (g, dkg, kg) és az űrtartalom (ml, dl, l) mértékegységei, átváltás, a megfelelő mértékegység kiválasztása.',
      requirements6th:
        'Átváltás a hosszúság, a tömeg (g–t) és az űrtartalom (ml–hl) mértékegységei között, vegyes alakok (3 m 25 cm), hiányzó mérőszámok pótlása.',
      requirements9th:
        'Biztos átváltás vegyes mértékegységekkel és tizedes törtekkel, „tedd igazzá az egyenlőséget” típusú feladatok.',
    },
    requireRightAngleMark: false,
    arrowPolicy: 'conversion-only',
  },
  {
    number: '10.2',
    folder: '02-ido',
    id: 'a-mer-ido',
    title: 'Idő: időpont, időtartam',
    shortTitle: 'Idő: időpont, időtartam',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'ido4-', '6-osztaly': 'ido6-', '9-osztaly': 'ido8-' },
    expectedRequirements: {
      requirements8th:
        'Óra, perc, másodperc, nap, hét; az óra leolvasása, időtartam kiszámítása (mikor ér oda?), menetrend olvasása.',
      requirements6th:
        'Átváltás a 60-as váltószámmal, időtartam éjfélen át, törtrész órából (3/4 óra = 45 perc), menetrendes feladatok.',
      requirements9th:
        'Időpontok és időtartamok vegyes alakban és tizedes törtként (1,25 óra), időzónák egyszerű esetben, idő a mozgásos feladatokban.',
    },
    requireRightAngleMark: false,
    arrowPolicy: 'conversion-and-timeline',
  },
  {
    number: '10.3',
    folder: '03-terulet-terfogat-mertekegysegei',
    id: 'a-mer-terulet-terfogat-egysegek',
    title: 'Terület és térfogat mértékegységei',
    shortTitle: 'Terület- és térfogat-mértékegységek',
    allowedLevels: ['6-osztaly', '9-osztaly'],
    explicitLevelsField: ['6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 2,
    quizPrefixes: { '6-osztaly': 'ttm6-', '9-osztaly': 'ttm8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th:
        'A terület (mm², cm², dm², m²) és a térfogat (cm³, dm³, m³) mértékegységei, a 100-as és 1000-es váltószám, 1 dm³ = 1 liter.',
      requirements9th:
        'Átváltás terület- és térfogat-mértékegységek között (km², ha, m³), vegyes feladatok űrtartalommal.',
    },
    requireRightAngleMark: false,
    arrowPolicy: 'conversion-only',
  },
  {
    number: '10.4',
    folder: '04-kerulet-terulet',
    id: 'a-mer-kerulet-terulet',
    title: 'Kerület és terület: téglalap, négyzet, összetett alakzatok',
    shortTitle: 'Kerület és terület',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'krt4-', '6-osztaly': 'krt6-', '9-osztaly': 'krt8-' },
    expectedRequirements: {
      requirements8th:
        'Kerület és terület négyzetrácson (négyzetek számolása), a téglalap és a négyzet kerülete, egyszerű összetett alakzatok.',
      requirements6th:
        'A téglalap és a négyzet kerülete és területe, összerakott téglalapok, kivágás és kiegészítés, hiányzó oldal a területből.',
      requirements9th:
        'Összetett alakzatok kerülete és területe darabolással és kiegészítéssel, a kerület és a terület változása az oldalak változásakor.',
    },
    requireRightAngleMark: true,
    arrowPolicy: 'forbidden',
  },
  {
    number: '10.5',
    folder: '05-sikidomok-terulete',
    id: 'a-mer-sikidomok',
    title: 'Háromszög, paralelogramma, trapéz, deltoid területe',
    shortTitle: 'Síkidomok területe',
    allowedLevels: ['9-osztaly'],
    explicitLevelsField: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'sik8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th: '',
      requirements9th:
        'A háromszög, a paralelogramma, a trapéz, a rombusz és a deltoid területe, a képletek levezetése darabolással, összetett síkidomok területe.',
    },
    requireRightAngleMark: true,
    arrowPolicy: 'forbidden',
  },
  {
    number: '10.6',
    folder: '06-kor-kerulete-terulete',
    id: 'a-mer-kor',
    title: 'A kör kerülete és területe',
    shortTitle: 'A kör kerülete és területe',
    allowedLevels: ['9-osztaly'],
    explicitLevelsField: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'kork8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th: '',
      requirements9th:
        'A kör kerülete és területe, a π közelítő értéke, félkör és negyedkör, körből és sokszögből összetett alakzatok.',
    },
    requireRightAngleMark: true,
    arrowPolicy: 'forbidden',
  },
  {
    number: '10.7',
    folder: '07-testek-halo-nezetek',
    id: 'a-mer-testek',
    title: 'Testek: felismerés, háló, nézetek, kiskocka-építmények',
    shortTitle: 'Testek, háló, nézetek',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'test4-', '6-osztaly': 'test6-', '9-osztaly': 'test8-' },
    expectedRequirements: {
      requirements8th:
        'Testek felismerése (kocka, téglatest, gúla, henger, gömb), a kocka hálója, kiskocka-építmények elölről és felülről, hány kiskockából áll.',
      requirements6th:
        'Testek tulajdonságai (lapok, élek, csúcsok), kocka- és téglatesthálók, nézetek, kiskocka-építmények.',
      requirements9th:
        'Testek élei, lapjai, csúcsai, hálók és nézetek, összeragasztott kockák és hasábok szerkezete.',
    },
    requireRightAngleMark: true,
    arrowPolicy: 'forbidden',
  },
  {
    number: '10.8',
    folder: '08-teglatest-kocka',
    id: 'a-mer-teglatest',
    title: 'Téglatest és kocka felszíne és térfogata',
    shortTitle: 'Téglatest és kocka',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'teg4-', '6-osztaly': 'teg6-', '9-osztaly': 'teg8-' },
    expectedRequirements: {
      requirements8th:
        'A téglatest térfogata kiskockák megszámolásával, hány kiskocka fér a dobozba, a lapok száma és alakja.',
      requirements6th:
        'A téglatest és a kocka felszíne és térfogata, hiányzó él a térfogatból, összerakott testek.',
      requirements9th:
        'Felszín és térfogat összetett, egybevágó kockákból vagy hasábokból ragasztott testeknél; a felszín változása ragasztáskor.',
    },
    requireRightAngleMark: true,
    arrowPolicy: 'forbidden',
  },
  {
    number: '10.9',
    folder: '09-hasab-henger',
    id: 'a-mer-hasab-henger',
    title: 'Hasáb és henger',
    shortTitle: 'Hasáb és henger',
    allowedLevels: ['9-osztaly'],
    explicitLevelsField: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'has8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th: '',
      requirements9th:
        'Az egyenes hasáb (háromszög, trapéz alapú is) és a henger felszíne és térfogata, a háló és a palást, gyakorlati feladatok.',
    },
    requireRightAngleMark: true,
    arrowPolicy: 'forbidden',
  },
];

const figureModules = import.meta.glob<Record<string, unknown>>(
  '../components/math/admission/topics/10-meres-terulet-terfogat/*/figures.tsx',
  { eager: true },
);

function extractSvgText(html: string): string {
  const ariaLabels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]);
  const textContent = html.replace(/<[^>]+>/g, ' ');
  return [...ariaLabels, textContent].join(' ').replace(/\s+/g, ' ').trim();
}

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
  const [minX, minY, vbWidth, vbHeight] = vbNums;
  const maxX = minX + vbWidth;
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

interface SvgTextBox {
  text: string;
  xLeft: number;
  xRight: number;
  yTop: number;
  yBottom: number;
}

function estimateSvgTextBoxes(html: string): SvgTextBox[] {
  const boxes: SvgTextBox[] = [];
  for (const match of html.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/gi)) {
    const attrs = match[1];
    const inner = match[2];
    const xMatch = attrs.match(/(?:^|\s)x\s*=\s*"([^"]+)"/i);
    const yMatch = attrs.match(/(?:^|\s)y\s*=\s*"([^"]+)"/i);
    if (!xMatch || !yMatch) continue;
    const baseX = Number.parseFloat(xMatch[1]);
    const baseY = Number.parseFloat(yMatch[1]);
    if (!Number.isFinite(baseX) || !Number.isFinite(baseY)) continue;

    const anchorMatch = attrs.match(/\btext-anchor\s*=\s*"([^"]+)"/i);
    const baseAnchor = (anchorMatch?.[1] ?? 'start').toLowerCase();
    const fsMatch = attrs.match(/\bfont-size\s*=\s*"([^"]+)"/i);
    const baseFs = fsMatch ? Number.parseFloat(fsMatch[1]) : 12;
    const fontSize = Number.isFinite(baseFs) && baseFs > 0 ? baseFs : 12;

    // Parse inline text & <tspan> segments to handle subscripts (dy=3/-3) vs multi-line tspans (|dy| >= 6)
    const tokenRe = /<tspan\b([^>]*)>([\s\S]*?)<\/tspan>|([^<]+)/gi;
    let curX = baseX;
    let curY = baseY;
    let curWidth = 0;
    let curMaxFs = fontSize;
    let curText = '';
    let hasSubscript = false;

    const flushLine = () => {
      const trimmed = curText.trim();
      if (trimmed.length === 0) return;
      const w = curWidth;
      let xLeft = curX;
      let xRight = curX + w;
      if (baseAnchor === 'middle') {
        xLeft = curX - w / 2;
        xRight = curX + w / 2;
      } else if (baseAnchor === 'end') {
        xLeft = curX - w;
        xRight = curX;
      }
      boxes.push({
        text: trimmed,
        xLeft,
        xRight,
        yTop: curY - 0.78 * curMaxFs,
        yBottom: curY + 0.18 * curMaxFs + (hasSubscript ? 3 : 0),
      });
    };

    for (const tok of inner.matchAll(tokenRe)) {
      if (tok[3] !== undefined) {
        const plain = tok[3].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
        curText += plain;
        curWidth += plain.length * fontSize * 0.52;
      } else {
        const tAttrs = tok[1] ?? '';
        const tBody = (tok[2] ?? '').replace(/<[^>]+>/g, '');
        const tDyMatch = tAttrs.match(/\bdy\s*=\s*"([^"]+)"/i);
        const tXMatch = tAttrs.match(/(?:^|\s)x\s*=\s*"([^"]+)"/i);
        const tFsMatch = tAttrs.match(/\bfont-size\s*=\s*"([^"]+)"/i);
        const tDy = tDyMatch ? Number.parseFloat(tDyMatch[1]) : 0;
        const tFs = tFsMatch ? Number.parseFloat(tFsMatch[1]) : fontSize;
        const effectiveFs = Number.isFinite(tFs) && tFs > 0 ? tFs : fontSize;

        if (tXMatch || (Number.isFinite(tDy) && Math.abs(tDy) >= 6)) {
          flushLine();
          curX = tXMatch ? Number.parseFloat(tXMatch[1]) : baseX;
          curY = Number.isFinite(tDy) ? curY + tDy : curY;
          curWidth = 0;
          curMaxFs = effectiveFs;
          curText = '';
          hasSubscript = false;
        } else if (Number.isFinite(tDy) && tDy > 0) {
          hasSubscript = true;
        }
        curText += tBody;
        curWidth += tBody.length * effectiveFs * 0.52;
      }
    }
    flushLine();
  }
  return boxes;
}

function collectSvgTextBoundsAndOverlapViolations(html: string, context: string): string[] {
  const vbMatch = html.match(/<svg\b[^>]*\bviewBox\s*=\s*"([^"]+)"/i);
  if (!vbMatch) return [`${context}: hiányzó viewBox`];
  const vbNums = (vbMatch[1].match(/[+-]?\d+(?:\.\d+)?/g) ?? []).map(Number);
  if (vbNums.length !== 4) return [`${context}: érvénytelen viewBox="${vbMatch[1]}"`];
  const [minX, , vbWidth] = vbNums;
  const maxX = minX + vbWidth;

  const boxes = estimateSvgTextBoxes(html);
  const violations: string[] = [];

  for (const box of boxes) {
    if (box.xLeft < minX - 2 || box.xRight > maxX + 2) {
      violations.push(
        `${context}: <text> "${box.text}" vízszintesen kilóg a viewBox [${minX}..${maxX}] tartományból (becsült [${box.xLeft.toFixed(1)}..${box.xRight.toFixed(1)}])`,
      );
    }
  }

  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i];
      const b = boxes[j];
      const overlapX = Math.min(a.xRight, b.xRight) - Math.max(a.xLeft, b.xLeft);
      const overlapY = Math.min(a.yBottom, b.yBottom) - Math.max(a.yTop, b.yTop);
      if (overlapX > 3 && overlapY > 2.5) {
        violations.push(
          `${context}: <text> átfedés "${a.text}" [${a.xLeft.toFixed(1)}..${a.xRight.toFixed(1)}, ${a.yTop.toFixed(1)}..${a.yBottom.toFixed(1)}] és "${b.text}" [${b.xLeft.toFixed(1)}..${b.xRight.toFixed(1)}, ${b.yTop.toFixed(1)}..${b.yBottom.toFixed(1)}] között (overlap: ${overlapX.toFixed(1)}×${overlapY.toFixed(1)})`,
        );
      }
    }
  }

  return violations;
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
      `${context}: elforgatott <rect> tilos a 10. témakör SVG-ábráiban (${match[0]})`,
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
      `${context}: kis négyzet/téglalap <rect> (${width}×${height}) tilos; használj data-right-angle="mark" jelölést (${match[0]})`,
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

function assertNoManualTriangleArrowheads(html: string, context: string) {
  for (const polyMatch of html.matchAll(/<polygon\b([^>]*?)\/?>/gi)) {
    const ptsMatch = polyMatch[1].match(/\bpoints\s*=\s*"([^"]+)"/i);
    if (!ptsMatch) continue;
    const pts = parsePointsAttr(ptsMatch[1]);
    if (pts.length === 3) {
      const maxE = maxEdgeLength(pts);
      expect(
        maxE,
        `${context}: kis 3 csúcsú <polygon> (max élhossz: ${maxE.toFixed(1)} px) nyílhegynek tűnik; nyílhegy tilos (${polyMatch[0]})`,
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
        `${context}: kis 3 csúcsú <path> (max élhossz: ${maxE.toFixed(1)} px) nyílhegynek tűnik; nyílhegy tilos (${pathMatch[0]})`,
      ).toBeGreaterThan(16);
    }
  }
}

/**
 * 10. témakör nyílszabályok ellenőrzése renderelt SVG HTML-ben:
 *  - 10.4–10.9 ('forbidden'): szigorúan nyílmentes (nincs <marker>, marker-end/start/mid, auto-start-reverse, sem kis 3 csúcsú nyílhegy).
 *  - 10.1–10.3 ('conversion-only' | 'conversion-and-timeline'):
 *      - nincs marker-start, marker-mid, orient="auto-start-reverse".
 *      - minden marker-end csak <line> vagy <path> elemen állhat data-arrow-kind="conversion" (10.1–10.3) vagy "timeline" (csak 10.2) attribútummal.
 *      - vízszintes <line data-arrow-kind="timeline"> esetén x2 > x1 kötelező.
 *      - minden <marker id="..."> hivatkozva van, és <marker> blokkon kívül nincs kézi kis háromszög-nyílhegy.
 */
function assertArrowPolicyTopic10SvgHtml(html: string, policy: ArrowPolicy, context: string) {
  expect(html, `${context}: marker-start tilos a 10. témakör SVG-iben`).not.toMatch(/\bmarker-start\s*=/i);
  expect(html, `${context}: marker-mid tilos a 10. témakör SVG-iben`).not.toMatch(/\bmarker-mid\s*=/i);
  expect(
    html,
    `${context}: orient="auto-start-reverse" tilos a 10. témakör SVG-iben`,
  ).not.toMatch(/\borient\s*=\s*["']auto-start-reverse["']/i);

  if (policy === 'forbidden') {
    expect(html, `${context}: <marker tilos a 10.4–10.9 altémák SVG-iben`).not.toMatch(/<marker\b/i);
    expect(html, `${context}: marker-end tilos a 10.4–10.9 altémák SVG-iben`).not.toMatch(/\bmarker-end\s*=/i);
    expect(html, `${context}: data-arrow-kind tilos a 10.4–10.9 altémák SVG-iben`).not.toMatch(/\bdata-arrow-kind\s*=/i);
    assertNoManualTriangleArrowheads(html, context);
    return;
  }

  const allowedKinds =
    policy === 'conversion-and-timeline' ? new Set(['conversion', 'timeline']) : new Set(['conversion']);

  const definedMarkerIds = new Set<string>();
  for (const m of html.matchAll(/<marker\b([^>]*?)\/?>/gi)) {
    const idMatch = m[1].match(/\bid\s*=\s*"([^"]+)"/i);
    expect(idMatch, `${context}: minden <marker> elemnek kötelező id attribútumot adni (${m[0]})`).toBeTruthy();
    definedMarkerIds.add(idMatch![1]);
  }

  const referencedMarkerIds = new Set<string>();
  for (const el of html.matchAll(/<([a-zA-Z0-9:-]+)\b([^>]*?)\/?>/g)) {
    const tag = el[1].toLowerCase();
    const attrs = el[2];
    const markerEndMatch = attrs.match(/\bmarker-end\s*=\s*"([^"]+)"/i);
    const arrowKindMatch = attrs.match(/\bdata-arrow-kind\s*=\s*"([^"]+)"/i);

    if (markerEndMatch) {
      expect(
        tag === 'line' || tag === 'path',
        `${context}: marker-end csak <line> vagy <path> elemen állhat (kapott: <${tag}>)`,
      ).toBe(true);
      expect(
        arrowKindMatch && allowedKinds.has(arrowKindMatch[1]),
        `${context}: marker-end elemen kötelező az engedélyezett data-arrow-kind (${[...allowedKinds].join(' | ')}), kapott: ${arrowKindMatch?.[1] ?? 'hiányzik'} (${el[0]})`,
      ).toBe(true);

      const urlMatch = markerEndMatch[1].match(/^url\(#([^)]+)\)$/);
      expect(urlMatch, `${context}: érvénytelen marker-end hivatkozás: "${markerEndMatch[1]}"`).toBeTruthy();
      const markerId = urlMatch![1];
      expect(
        definedMarkerIds.has(markerId),
        `${context}: marker-end="url(#${markerId})" ismeretlen <marker> azonosítóra mutat`,
      ).toBe(true);
      referencedMarkerIds.add(markerId);
    }

    if (arrowKindMatch) {
      const kind = arrowKindMatch[1];
      expect(
        allowedKinds.has(kind),
        `${context}: érvénytelen data-arrow-kind="${kind}" ezen az altémán (engedélyezett: ${[...allowedKinds].join(', ')})`,
      ).toBe(true);

      if (tag === 'line' && kind === 'timeline') {
        const x1m = attrs.match(/\bx1\s*=\s*"([^"]+)"/i);
        const y1m = attrs.match(/\by1\s*=\s*"([^"]+)"/i);
        const x2m = attrs.match(/\bx2\s*=\s*"([^"]+)"/i);
        const y2m = attrs.match(/\by2\s*=\s*"([^"]+)"/i);
        const x1 = x1m ? Number.parseFloat(x1m[1]) : Number.NaN;
        const y1 = y1m ? Number.parseFloat(y1m[1]) : Number.NaN;
        const x2 = x2m ? Number.parseFloat(x2m[1]) : Number.NaN;
        const y2 = y2m ? Number.parseFloat(y2m[1]) : Number.NaN;
        expect(
          Number.isFinite(x1) && Number.isFinite(y1) && Number.isFinite(x2) && Number.isFinite(y2),
          `${context}: <line data-arrow-kind="timeline"> koordinátái nem érvényes számok (${el[0]})`,
        ).toBe(true);
        if (Math.abs(y2 - y1) < 1) {
          expect(
            x2,
            `${context}: vízszintes időegyenes (<line data-arrow-kind="timeline">) nyila jobbra (x2 > x1) mutasson (${el[0]})`,
          ).toBeGreaterThan(x1);
        }
      }
    }
  }

  for (const id of definedMarkerIds) {
    expect(
      referencedMarkerIds.has(id),
      `${context}: a <marker id="${id}"> nincs használva érvényes data-arrow-kind-del ellátott marker-end hivatkozásban`,
    ).toBe(true);
  }

  const htmlWithoutMarkers = html.replace(/<marker\b[^>]*>[\s\S]*?<\/marker>/gi, '');
  assertNoManualTriangleArrowheads(htmlWithoutMarkers, context);
}

function assertFiguresSourceConforms(source: string, spec: SubtopicSpec) {
  const stripped = source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '');

  if (spec.requireRightAngleMark) {
    expect(
      stripped,
      `${spec.folder}/figures.tsx forráskódja nem tartalmaz data-right-angle="mark" magyar derékszög-jelölést`,
    ).toContain('data-right-angle="mark"');
  }

  const rectTags = [...stripped.matchAll(/<rect\b([\s\S]*?)\/?>/g)];
  for (const match of rectTags) {
    const attrs = match[1];
    expect(
      attrs,
      `${spec.folder}/figures.tsx: elforgatott <rect> tilos (<rect${attrs}>)`,
    ).not.toMatch(/\btransform\s*=/);

    const wLit = attrs.match(/(?:^|\s)width\s*=\s*(?:\{\s*(\d+(?:\.\d+)?)\s*\}|"(\d+(?:\.\d+)?)")/);
    const hLit = attrs.match(/(?:^|\s)height\s*=\s*(?:\{\s*(\d+(?:\.\d+)?)\s*\}|"(\d+(?:\.\d+)?)")/);
    if (wLit && hLit) {
      const w = Number.parseFloat(wLit[1] ?? wLit[2]);
      const h = Number.parseFloat(hLit[1] ?? hLit[2]);
      expect(
        w <= 24 && h <= 24,
        `${spec.folder}/figures.tsx: kis <rect> (${w}×${h}) tilos; használj data-right-angle="mark" jelölést vagy <line>/<polygon> rácsot`,
      ).toBe(false);
    }
  }

  expect(stripped, `${spec.folder}/figures.tsx: markerStart / marker-start tilos`).not.toMatch(
    /\bmarker(?:Start|-start)\b/,
  );
  expect(stripped, `${spec.folder}/figures.tsx: markerMid / marker-mid tilos`).not.toMatch(
    /\bmarker(?:Mid|-mid)\b/,
  );
  expect(
    stripped,
    `${spec.folder}/figures.tsx: orient="auto-start-reverse" tilos`,
  ).not.toMatch(/\borient\s*=\s*["']auto-start-reverse["']/);

  if (spec.arrowPolicy === 'forbidden') {
    expect(stripped, `${spec.folder}/figures.tsx: <marker tilos a 10.4–10.9 altémákban`).not.toMatch(/<marker\b/);
    expect(stripped, `${spec.folder}/figures.tsx: markerEnd / marker-end tilos a 10.4–10.9 altémákban`).not.toMatch(
      /\bmarker(?:End|-end)\b/,
    );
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

function normalizeMathOption(opt: string): string {
  const stripped = opt
    .replace(/\$+/g, '')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')
    .replace(/\{,\}/g, '.')
    .replace(/,/g, '.')
    .replace(/\\cdot/g, '·')
    .replace(/\\pi/g, 'π')
    .replace(/\\;/g, ' ')
    .replace(/\\,/g, ' ')
    .replace(/\\:/g, ' ')
    .replace(/\^\\circ/g, '°')
    .replace(/\^2/g, '²')
    .replace(/\^3/g, '³')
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
    if (den !== 0) {
      const unit = fracWithUnit[3].trim();
      return `${Number(fracWithUnit[1]) / den}${unit}`;
    }
  }
  return stripped.replace(
    /(\d)\s+(mm²|cm²|dm²|m²|km²|mm³|cm³|dm³|m³|mm|cm|dm|m|km|mg|g|dkg|kg|t|ml|cl|dl|l|hl|liter|mp|másodperc|perc|óra|nap|hét|ha|a|°|π)/g,
    '$1$2',
  );
}

const PHYSICAL_UNIT_TABLE: Record<string, { dim: string; factor: number }> = {
  // Length (base: mm)
  mm: { dim: 'length', factor: 1 },
  cm: { dim: 'length', factor: 10 },
  dm: { dim: 'length', factor: 100 },
  m: { dim: 'length', factor: 1000 },
  km: { dim: 'length', factor: 1_000_000 },
  // Mass (base: mg)
  mg: { dim: 'mass', factor: 1 },
  g: { dim: 'mass', factor: 1_000 },
  dkg: { dim: 'mass', factor: 10_000 },
  kg: { dim: 'mass', factor: 1_000_000 },
  q: { dim: 'mass', factor: 100_000_000 },
  mázsa: { dim: 'mass', factor: 100_000_000 },
  t: { dim: 'mass', factor: 1_000_000_000 },
  tonna: { dim: 'mass', factor: 1_000_000_000 },
  // Volume / capacity (base: mm³ = 0.001 ml)
  'mm³': { dim: 'volume', factor: 1 },
  'cm³': { dim: 'volume', factor: 1_000 },
  ml: { dim: 'volume', factor: 1_000 },
  cl: { dim: 'volume', factor: 10_000 },
  dl: { dim: 'volume', factor: 100_000 },
  'dm³': { dim: 'volume', factor: 1_000_000 },
  l: { dim: 'volume', factor: 1_000_000 },
  liter: { dim: 'volume', factor: 1_000_000 },
  hl: { dim: 'volume', factor: 100_000_000 },
  'm³': { dim: 'volume', factor: 1_000_000_000 },
  // Area (base: mm²)
  'mm²': { dim: 'area', factor: 1 },
  'cm²': { dim: 'area', factor: 100 },
  'dm²': { dim: 'area', factor: 10_000 },
  'm²': { dim: 'area', factor: 1_000_000 },
  ár: { dim: 'area', factor: 100_000_000 },
  a: { dim: 'area', factor: 100_000_000 },
  ha: { dim: 'area', factor: 10_000_000_000 },
  hektár: { dim: 'area', factor: 10_000_000_000 },
  'km²': { dim: 'area', factor: 1_000_000_000_000 },
  // Time (base: mp)
  mp: { dim: 'time', factor: 1 },
  másodperc: { dim: 'time', factor: 1 },
  perc: { dim: 'time', factor: 60 },
  óra: { dim: 'time', factor: 3_600 },
  nap: { dim: 'time', factor: 86_400 },
  hét: { dim: 'time', factor: 604_800 },
};

function normalizePhysicalQuantityOption(opt: string): string | null {
  let cleaned = opt
    .replace(/\$+/g, '')
    .replace(/\\(?:text|mathrm|textbf|mathbf)\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([+-]?\d+(?:[.,]\d+)?)\}\{([+-]?\d+(?:[.,]\d+)?)\}/g, (_, n, d) => {
      const num = Number(n.replace(',', '.'));
      const den = Number(d.replace(',', '.'));
      return den !== 0 ? String(num / den) : `${n}/${d}`;
    })
    .replace(/\{,\}/g, '.')
    .replace(/,/g, '.')
    .replace(/\\;/g, ' ')
    .replace(/\\,/g, '')
    .replace(/\\:/g, ' ')
    .replace(/\^2/g, '²')
    .replace(/\^3/g, '³')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

  // Collapse space-separated thousand groups like "10 000" -> "10000"
  cleaned = cleaned.replace(/(\d)\s+(\d{3})(?!\d)/g, '$1$2');
  if (!cleaned || /[=+\-*/<>]/.test(cleaned)) return null;

  const pairRe = /([+-]?\d+(?:\.\d+)?)\s*(mm²|cm²|dm²|m²|km²|mm³|cm³|dm³|m³|mm|cm|dm|m|km|mg|dkg|kg|g|mázsa|tonna|q|t|ml|cl|dl|liter|hl|l|hektár|ha|ár|a|másodperc|mp|perc|óra|nap|hét)(?=$|[\s\d,;.)!?])/gi;
  let pos = 0;
  let dim: string | null = null;
  let total = 0;
  let count = 0;

  for (const m of cleaned.matchAll(pairRe)) {
    const gap = cleaned.slice(pos, m.index).trim();
    if (gap.length > 0) return null;
    const val = Number.parseFloat(m[1]);
    const unitInfo = PHYSICAL_UNIT_TABLE[m[2].toLowerCase()];
    if (!Number.isFinite(val) || !unitInfo) return null;
    if (dim === null) dim = unitInfo.dim;
    else if (dim !== unitInfo.dim) return null;
    total += val * unitInfo.factor;
    count += 1;
    pos = (m.index ?? 0) + m[0].length;
  }

  if (count === 0 || cleaned.slice(pos).trim().length > 0) return null;
  const rounded = Math.round(total * 1e6) / 1e6;
  return `${dim}:${rounded}`;
}

describe('10. Mérés, terület és térfogat (10.1–10.9) – témakör teljesség és integráció', () => {
  it('mind a 9 altéma aktív, sorrendjük és azonosítóik pontosak (beleértve az ékezetes a-mer-mertkegységek-et), egyik sem comingSoon', () => {
    expect(meresTopic.id).toBe('a-meres');
    expect(meresTopic.subtopics).toHaveLength(9);
    expect(meresTopic.subtopics.map((s) => s.id)).toEqual(SUBTOPICS_10_1_TO_10_9.map((s) => s.id));
    expect(meresTopic.subtopics[0].id).toBe('a-mer-mertkegységek');

    for (const sub of meresTopic.subtopics) {
      expect(sub.comingSoon, `${sub.id} még comingSoon!`).toBeUndefined();
      expect(hasContent(sub), `${sub.id} hasContent(sub) === false`).toBe(true);
    }
  });

  it('a README.md és az admissionSearchCatalog.json frissítve van a 10.1–10.9 altémákra', () => {
    const readme = readFileSync(resolve(TOPIC_DIR, 'README.md'), 'utf8');
    expect(readme.toLowerCase(), 'README.md sehol sem tartalmazhat "hamarosan" szöveget').not.toContain('hamarosan');

    for (const spec of SUBTOPICS_10_1_TO_10_9) {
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

    const topic10Catalog = catalog.find((t) => t.id === 'a-meres');
    expect(topic10Catalog).toBeDefined();
    expect(topic10Catalog!.subtopics).toHaveLength(9);
    expect(topic10Catalog!.subtopics.map((s) => s.id)).toEqual(SUBTOPICS_10_1_TO_10_9.map((s) => s.id));

    for (const spec of SUBTOPICS_10_1_TO_10_9) {
      const entry = topic10Catalog!.subtopics.find((s) => s.id === spec.id);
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

  it('a 10. témakör összesen 600 kvízkérdést tartalmaz (20 × 30), és minden ID egyedi a teljes felvételi rendszerben és a legacyQuizzes.ts-ben is', () => {
    const seenInTopic10 = new Map<string, string>();
    const otherIds = new Map<string, string>();
    const duplicates: string[] = [];

    for (const topic of admissionTopics) {
      if (topic.id === meresTopic.id) continue;
      for (const sub of topic.subtopics) {
        for (const item of collectAllQuestionIdsFromSubtopic(sub)) {
          if (!otherIds.has(item.id)) {
            otherIds.set(item.id, `${topic.id}/${item.source}`);
          }
        }
      }
    }

    for (const [legacyName, legacyList] of [
      ['legacyQuizzes/easy', quizMeresEasy],
      ['legacyQuizzes/medium', quizMeresMedium],
      ['legacyQuizzes/hard', quizMeresHard],
    ] as const) {
      for (const q of legacyList) {
        if (!otherIds.has(q.id)) {
          otherIds.set(q.id, `10-meres-terulet-terfogat/${legacyName}`);
        }
      }
    }

    let totalTopic10Questions = 0;
    for (const sub of meresTopic.subtopics) {
      const ids = collectAllQuestionIdsFromSubtopic(sub);
      totalTopic10Questions += ids.length;
      for (const item of ids) {
        const prevInTopic10 = seenInTopic10.get(item.id);
        if (prevInTopic10) {
          duplicates.push(`${item.id}: ${prevInTopic10} vs ${item.source}`);
        } else {
          seenInTopic10.set(item.id, item.source);
        }
        const collisionInOther = otherIds.get(item.id);
        if (collisionInOther) {
          duplicates.push(`${item.id}: ${item.source} vs ${collisionInOther}`);
        }
      }
    }

    expect(totalTopic10Questions, 'a 10. témakörben pontosan 20 × 30 = 600 kvízkérdésnek kell lennie').toBe(600);
    expect(duplicates, `Ütköző kvíz-azonosítók a 10. témakörben: ${duplicates.join('; ')}`).toEqual([]);
  });
});

describe.each(SUBTOPICS_10_1_TO_10_9)('$number $title ($folder) – elfogadási ellenőrzés', (spec) => {
  const sub = meresTopic.subtopics.find((s) => s.id === spec.id)!;
  const subDir = resolve(TOPIC_DIR, spec.folder);

  it('metaadatok, levels, requirements* és fájlszerkezet pontosak', () => {
    expect(sub, `${spec.id} hiányzik a meresTopic.subtopics tömbből`).toBeDefined();
    expect(sub.title).toBe(spec.title);
    expect(sub.shortTitle).toBe(spec.shortTitle);
    expect(sub.level).toBe(0);
    expect(sub.comingSoon).toBeUndefined();

    if (spec.explicitLevelsField) {
      expect(sub.levels).toEqual(spec.explicitLevelsField);
    } else {
      expect(sub.levels).toBeUndefined();
    }

    expect(sub.requirements8th).toBe(spec.expectedRequirements.requirements8th);
    expect(sub.requirements6th).toBe(spec.expectedRequirements.requirements6th);
    expect(sub.requirements9th).toBe(spec.expectedRequirements.requirements9th);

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

  it('figures.tsx >= 4 SVG-komponenst exportál, és minden SVG megfelel a magyar derékszög- és nyílszabályoknak', () => {
    const modKey = Object.keys(figureModules).find((k) => k.endsWith(`/${spec.folder}/figures.tsx`));
    expect(modKey, `${spec.folder}/figures.tsx nem található a modulok között`).toBeDefined();
    const figMod = figureModules[modKey!];
    const exportedComponents = Object.values(figMod).filter((v) => typeof v === 'function');
    expect(
      exportedComponents.length,
      `${spec.folder}/figures.tsx legalább 4 ábrakomponenst exportáljon`,
    ).toBeGreaterThanOrEqual(4);

    const figuresSource = readFileSync(resolve(subDir, 'figures.tsx'), 'utf8');
    assertFiguresSourceConforms(figuresSource, spec);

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

    expect(
      figuresToRender.length,
      `${spec.folder}: legalább 3 ábra jelenjen meg a tananyagban és példákban`,
    ).toBeGreaterThanOrEqual(3);

    let totalRightAngleMarks = 0;

    for (const item of figuresToRender) {
      const html = assertValidSvg(item.node, item.label);
      totalRightAngleMarks += assertHungarianRightAnglesInSvgHtml(html, item.label);
      assertArrowPolicyTopic10SvgHtml(html, spec.arrowPolicy, item.label);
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
              assertArrowPolicyTopic10SvgHtml(html, spec.arrowPolicy, label);
            }
          });
        }
      }
    }

    if (spec.requireRightAngleMark) {
      expect(
        totalRightAngleMarks,
        `${spec.folder}: a renderelt SVG-ábrákban meg kell jelennie a magyar derékszög-jelölésnek (data-right-angle="mark")`,
      ).toBeGreaterThanOrEqual(1);
    }
  });

  it('minden renderelt SVG <text> elem a viewBox vízszintes határain belül marad és nem fedi át egymást', () => {
    const violations: string[] = [];

    const modKey = Object.keys(figureModules).find((k) => k.endsWith(`/${spec.folder}/figures.tsx`));
    if (modKey) {
      const figMod = figureModules[modKey];
      for (const [exportName, comp] of Object.entries(figMod)) {
        if (typeof comp !== 'function' || exportName === 'RightAngleMark') continue;
        try {
          const el = createElement(comp as () => ReactElement);
          const html = renderToStaticMarkup(el);
          if (html.includes('<svg')) {
            violations.push(...collectSvgTextBoundsAndOverlapViolations(html, `${spec.folder}/figures.tsx:${exportName}()`));
          }
        } catch {
          // Paraméterezett ábrák (kötelező propokkal) a theory/examples/quiz ágakon ellenőrződnek
        }
      }
    }

    sub.lesson?.forEach((b, idx) => {
      if (b.type === 'figure' && isValidElement(b.figure)) {
        const html = renderToStaticMarkup(b.figure as ReactElement);
        violations.push(...collectSvgTextBoundsAndOverlapViolations(html, `${spec.folder}/theory.tsx#block[${idx}]`));
      }
    });

    sub.workedExamples?.forEach((b, idx) => {
      if (b.type === 'figure' && isValidElement(b.figure)) {
        const html = renderToStaticMarkup(b.figure as ReactElement);
        violations.push(...collectSvgTextBoundsAndOverlapViolations(html, `${spec.folder}/examples.tsx#block[${idx}]`));
      } else if (b.type === 'example' || b.type === 'exam-task') {
        if (b.figure && isValidElement(b.figure)) {
          const html = renderToStaticMarkup(b.figure as ReactElement);
          violations.push(...collectSvgTextBoundsAndOverlapViolations(html, `${spec.folder}/examples.tsx#${b.type}[${idx}].figure`));
        }
        b.steps.forEach((s, si) => {
          if (s.figure && isValidElement(s.figure)) {
            const html = renderToStaticMarkup(s.figure as ReactElement);
            violations.push(...collectSvgTextBoundsAndOverlapViolations(html, `${spec.folder}/examples.tsx#${b.type}[${idx}].steps[${si}]`));
          }
        });
      }
    });

    if (sub.practiceQuiz) {
      for (const [level, quiz] of Object.entries(sub.practiceQuiz)) {
        if (!quiz) continue;
        for (const diff of ['easy', 'medium', 'hard'] as const) {
          for (const q of quiz[diff]) {
            if (q.figure !== undefined && isValidElement(q.figure)) {
              const html = renderToStaticMarkup(q.figure as ReactElement);
              violations.push(...collectSvgTextBoundsAndOverlapViolations(html, `${spec.folder}/${level}/${q.id}`));
            }
          }
        }
      }
    }

    expect(violations, violations.join('\n')).toEqual([]);
  });

  it('theory.tsx szerkezeti invariánsok és GFM táblázatok tisztasága', () => {
    expect(sub.lesson, `${spec.folder}: lesson hiányzik`).toBeDefined();
    const lesson = sub.lesson!;
    expect(lesson.length).toBeGreaterThan(0);

    for (const b of lesson) {
      for (const disallowed of ALL_EXAM_TYPES.filter((e) => !spec.allowedLevels.includes(e))) {
        expect(b.levels ?? [], `${spec.folder}/theory.tsx: tiltott '${disallowed}' szint`).not.toContain(disallowed);
      }
      if (b.type === 'check') {
        for (const q of b.questions) {
          for (const disallowed of ALL_EXAM_TYPES.filter((e) => !spec.allowedLevels.includes(e))) {
            expect(q.levels ?? [], `${spec.folder}/theory.tsx check kérdés: tiltott '${disallowed}' szint`).not.toContain(
              disallowed,
            );
          }
        }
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
      expect(new Set(sectionTitles).size, `${spec.folder}/${exam}: egyedi section címek kellenek`).toBe(
        sectionTitles.length,
      );

      expect(summaries.length, `${spec.folder}/${exam}: legalább 1 látható summary blokk kell`).toBeGreaterThanOrEqual(1);
      for (const s of summaries) {
        expect(s.items.length, `${spec.folder}/${exam}: üres summary.items`).toBeGreaterThanOrEqual(1);
      }

      expect(checks.length, `${spec.folder}/${exam}: legalább 1 látható check blokk kell`).toBeGreaterThanOrEqual(1);
      const visibleCheckQuestions = checks.flatMap((c) => c.questions.filter((q) => isForLevel(q.levels, exam)));
      expect(
        visibleCheckQuestions.length,
        `${spec.folder}/${exam}: legalább 1 látható check kérdés kell`,
      ).toBeGreaterThanOrEqual(1);
      for (const q of visibleCheckQuestions) {
        expect(q.question.trim().length).toBeGreaterThan(0);
        expect(q.feedback.trim().length).toBeGreaterThan(0);
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(Number.isInteger(q.correct)).toBe(true);
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(q.options.length);
      }

      expect(
        figures.length,
        `${spec.folder}/${exam}: legalább 1 látható figure blokk kell a theory.tsx-ben`,
      ).toBeGreaterThanOrEqual(1);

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
      for (const disallowed of ALL_EXAM_TYPES.filter((e) => !spec.allowedLevels.includes(e))) {
        expect(b.levels ?? [], `${spec.folder}/examples.tsx: tiltott '${disallowed}' szint`).not.toContain(disallowed);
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
          expect(
            m,
            `${spec.folder}/${exam}/${task.title}: nem értelmezhető pontszám a scoring sorban: "${line}"`,
          ).toBeTruthy();
          return acc + Number(m![1]);
        }, 0);
        expect(sum, `${spec.folder}/${exam}/${task.title}: scoring összeg (${sum}) != points (${task.points})`).toBe(
          task.points,
        );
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
          expect(
            q.id.startsWith(expectedPrefix),
            `${spec.folder}/${exam}/${diff}: hibás ID előtag (${q.id}, várt: ${expectedPrefix})`,
          ).toBe(true);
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
          if (
            (spec.number === '10.1' || spec.number === '10.2' || spec.number === '10.3') &&
            !/(?:nem egyenlő|kakukktojás)/i.test(q.question)
          ) {
            const normalizedUnits = q.options.map((o) => normalizePhysicalQuantityOption(o) ?? normalizeMathOption(o));
            expect(
              new Set(normalizedUnits).size,
              `${q.id}: fizikailag azonos nagyságú (átváltható) válaszopciók: ${JSON.stringify(q.options)} -> ${JSON.stringify(normalizedUnits)}`,
            ).toBe(4);
          }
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
      expect(
        quiz!.cheatSheets!.length,
        `${spec.folder}/${exam}: legalább 3 cheatSheet kártya kell`,
      ).toBeGreaterThanOrEqual(3);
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
          const normalized = q.question.replace(/\s+/g, ' ').trim();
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

const FORBIDDEN_GRADE_4_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: 'kör terület/kerület π-vel', regex: /(?:r\^2\s*\\?pi|2\s*r\s*\\?pi|d\s*\\?pi|\\pi\s*\\approx)/i },
  { label: 'hektár', regex: /\bhektár\b/i },
  { label: 'Pitagorasz', regex: /pitagorasz/i },
  { label: 'négyzetgyök', regex: /négyzetgyök|\\sqrt\{/i },
  { label: 'tizedes óra (pl. 1,25 óra)', regex: /\d+[.,{,}]+25\s*óra|\d+\{,\}\d+\s*(?:\\text\{\s*)?óra/i },
  { label: 'időzóna', regex: /időzóna/i },
  { label: 'körgyűrű / körcikk', regex: /körgyűrű|körcikk/i },
  { label: 'trapéz / paralelogramma / deltoid / rombusz területe', regex: /(?:trapéz|paralelogramma|deltoid|rombusz)\s+terület/i },
  { label: 'henger vagy hasáb felszíne/térfogata', regex: /(?:henger|hasáb)\s+(?:felszín|térfogat|palást)/i },
  { label: 'téglatest felszínképlet A = 2(ab+...)', regex: /2\s*\(\s*a\s*\\cdot\s*b|felszínképlet/i },
];

const FORBIDDEN_GRADE_6_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: 'kör terület/kerület π-vel', regex: /(?:r\^2\s*\\?pi|2\s*r\s*\\?pi|d\s*\\?pi|\\pi\s*\\approx)/i },
  { label: 'hektár (ha)', regex: /\bhektár\b|\d\s*(?:\\text\{\s*)?ha\b/i },
  { label: 'Pitagorasz', regex: /pitagorasz/i },
  { label: 'négyzetgyök', regex: /négyzetgyök|\\sqrt\{/i },
  { label: 'tizedes óra (pl. 1,25 óra)', regex: /\d+\{,\}\d+\s*(?:\\text\{\s*)?óra|\d+,\d+\s*óra/i },
  { label: 'időzóna', regex: /időzóna/i },
  { label: 'körgyűrű / körcikk', regex: /körgyűrű|körcikk/i },
  { label: 'henger vagy hasáb felszíne/térfogata', regex: /(?:henger|hasáb)\s+(?:felszín|térfogat|palást)/i },
];

const FORBIDDEN_TOPIC_10_BOUNDARY_PATTERNS: { label: string; regex: RegExp }[] = [
  {
    label: 'nevezetes háromszögvonalak (9. témakör)',
    regex:
      /súlypont|magasságpont|háromszög[^.?!\n]{0,40}beírt kör|beírt kör[^.?!\n]{0,40}(?:középpont|szögfelező)|köré írt kör|euler-egyenes/i,
  },
  { label: 'méretarány / térképlépték (5.3)', regex: /méretarány|térképlépték/i },
  { label: 'koordináta-rendszeres rácssokszög (6.3)', regex: /koordináta-rendszerben/i },
];

const QUIZ_FIGURE_NO_LEAKAGE_CASES: {
  id: string;
  forbidden: string[];
  required?: string[];
}[] = [
  // 10.2 Idő: időpont, időtartam
  { id: 'ido6-e-1', forbidden: ['45 perc'] },
  { id: 'ido8-e-1', forbidden: ['1 óra 15 perc'] },
  // 10.3 Terület és térfogat mértékegységei
  { id: 'ttm6-e-1', forbidden: ['100', '100 db', '100 cm', '= 100'], required: ['?'] },
  { id: 'ttm6-e-2', forbidden: ['1000', '1000 cm³', 'összesen 1000'], required: ['? cm³'] },
  { id: 'ttm6-e-10', forbidden: ['100', '1000', 'között 100', '100-zal', '1000-rel'] },
  // 10.4 Kerület és terület
  { id: 'krt4-e-1', forbidden: ['= 15', '= 16'] },
  { id: 'krt8-e-2', forbidden: ['4 ·', '4 · (a · b)'] },
  // 10.7 Testek: felismerés, háló, nézetek
  { id: 'test6-m-1', forbidden: [] },
];

function findQuizQuestionById(id: string): PracticeQuestion | undefined {
  for (const sub of meresTopic.subtopics) {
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

function findPatternViolations(
  entries: { label: string; text: string }[],
  patterns: { label: string; regex: RegExp }[],
): string[] {
  const violations: string[] = [];
  for (const entry of entries) {
    for (const pat of patterns) {
      if (pat.regex.test(entry.text)) {
        violations.push(`${entry.label} (${pat.label}): "${entry.text}"`);
      }
    }
  }
  return violations;
}

describe('10. témakör – regressziós ellenőrzések (évfolyam-elszigetelés, témahatárok és kvízábra-szivárgás)', () => {
  it.each(['a-mer-mertkegységek', 'a-mer-ido', 'a-mer-kerulet-terulet', 'a-mer-testek', 'a-mer-teglatest'])(
    '%s (8-osztaly / 4. o.): nem tartalmaz 8.-os vagy felsőbb osztályos fogalmakat/képleteket',
    (subId) => {
      const sub = meresTopic.subtopics.find((s) => s.id === subId)!;
      expect(sub, `${subId} nem található`).toBeDefined();
      const quiz = sub.practiceQuiz?.['8-osztaly'];
      const entries = [
        ...collectVisibleTextForLevel(sub.lesson ?? [], '8-osztaly').map((e) => ({ ...e, label: `theory/${e.label}` })),
        ...collectVisibleTextForLevel(sub.workedExamples ?? [], '8-osztaly').map((e) => ({
          ...e,
          label: `examples/${e.label}`,
        })),
        ...(quiz ? collectQuizTextStrings(quiz, 'quiz/negyedik') : []),
      ];

      const violations = findPatternViolations(entries, FORBIDDEN_GRADE_4_PATTERNS);
      expect(violations, `${subId} (8-osztaly) tiltott fogalmak: ${violations.join('; ')}`).toEqual([]);
    },
  );

  it.each([
    'a-mer-mertkegységek',
    'a-mer-ido',
    'a-mer-terulet-terfogat-egysegek',
    'a-mer-kerulet-terulet',
    'a-mer-testek',
    'a-mer-teglatest',
  ])(
    '%s (6-osztaly / 6. o.): nem tartalmaz 8.-os vagy tiltott fogalmakat/képleteket',
    (subId) => {
      const sub = meresTopic.subtopics.find((s) => s.id === subId)!;
      expect(sub, `${subId} nem található`).toBeDefined();
      const quiz = sub.practiceQuiz?.['6-osztaly'];
      const entries = [
        ...collectVisibleTextForLevel(sub.lesson ?? [], '6-osztaly').map((e) => ({ ...e, label: `theory/${e.label}` })),
        ...collectVisibleTextForLevel(sub.workedExamples ?? [], '6-osztaly').map((e) => ({
          ...e,
          label: `examples/${e.label}`,
        })),
        ...(quiz ? collectQuizTextStrings(quiz, 'quiz/hatodik') : []),
      ];

      const violations = findPatternViolations(entries, FORBIDDEN_GRADE_6_PATTERNS);
      expect(violations, `${subId} (6-osztaly) tiltott fogalmak: ${violations.join('; ')}`).toEqual([]);
    },
  );

  it.each(SUBTOPICS_10_1_TO_10_9)(
    '$number $id: a teljes altéma betartja a 10. témakör témahatárait',
    (spec) => {
      const sub = meresTopic.subtopics.find((s) => s.id === spec.id)!;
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

      const violations = findPatternViolations(entries, FORBIDDEN_TOPIC_10_BOUNDARY_PATTERNS);
      expect(violations, `${spec.id} témahatár-sértések: ${violations.join('; ')}`).toEqual([]);
    },
  );

  it('a kvízkérdések SVG-ábrái nem tartalmaznak nyers $-t vagy NaN/undefined értéket, nem szivárogtatják ki a 90°-os választ, és az ábra nélküli kérdések önállóak', () => {
    const missingFigureRefs: string[] = [];
    const rightAngleLeaks: string[] = [];

    for (const sub of meresTopic.subtopics) {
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
              !/derékszögű/i.test(q.question);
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
    'a $id kvízkérdés SVG-ábrája megvan és nem szivárogtatja ki a választ',
    ({ id, forbidden, required }) => {
      const q = findQuizQuestionById(id);
      expect(q, `${id} kvízkérdés nem található`).toBeDefined();
      expect(q!.figure, `${id} kérdéshez tartoznia kell ábrának`).toBeDefined();
      const html = assertValidSvg(q!.figure, id);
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
    },
  );

  it('regresszió (10.3 examples.tsx): az 1 m³ = 1000 dm³ VolumeThousandCubeFigure ábra nem keveri a dm³-t cm³-rel', () => {
    const sub103 = meresTopic.subtopics.find((s) => s.id === 'a-mer-terulet-terfogat-egysegek')!;
    expect(sub103).toBeDefined();
    const exBlock = (sub103.workedExamples ?? []).find(
      (b): b is Extract<LessonBlock, { type: 'example' }> =>
        b.type === 'example' &&
        b.figure !== undefined &&
        extractSvgText(renderToStaticMarkup(b.figure as ReactElement)).includes('1 m³ = 1000 dm³'),
    );
    expect(exBlock, '10.3 examples.tsx: nem található az 1 m³ = 1000 dm³ VolumeThousandCubeFigure példa').toBeDefined();
    const visibleText = extractSvgText(renderToStaticMarkup(exBlock!.figure as ReactElement));
    expect(visibleText, '10.3 VolumeThousandCubeFigure (1 m³ = 1000 dm³) nem tartalmazhat "100 cm³" szöveget').not.toContain(
      '100 cm³',
    );
    expect(
      visibleText,
      '10.3 VolumeThousandCubeFigure (1 m³ = 1000 dm³) nem tartalmazhat "1000 cm³" szöveget',
    ).not.toContain('1000 cm³');
  });

  it('matematikai regresszió (10.7 test8-h-7): a háromszög alapú hasábra ragasztott kockánál a koplanáris alaplapok összeolvadása miatt 7 lap marad', () => {
    const q = findQuizQuestionById('test8-h-7');
    expect(q, 'test8-h-7 nem található').toBeDefined();
    expect(
      q!.options[q!.correctAnswer],
      'test8-h-7 helyes válasza a koplanáris lapok összeolvadása miatt $7$ kell legyen',
    ).toBe('$7$');
  });

  it('fizikai mértékegység-normalizáló regresszió: felismeri az ekvivalens mennyiségeket (pl. 2 m 5 cm === 2050 mm) és mert4-m-4 opciói megkülönböztethetők', () => {
    expect(normalizePhysicalQuantityOption('$2\\text{ m } 5\\text{ cm}$')).toBe('length:2050');
    expect(normalizePhysicalQuantityOption('$2050\\text{ mm}$')).toBe('length:2050');
    expect(normalizePhysicalQuantityOption('$1\\text{ dm}^3$')).toBe(
      normalizePhysicalQuantityOption('$1000\\text{ ml}$'),
    );
    expect(normalizePhysicalQuantityOption('$1\\text{ óra } 15\\text{ perc}$')).toBe(
      normalizePhysicalQuantityOption('$75\\text{ perc}$'),
    );
    const mert4m4 = findQuizQuestionById('mert4-m-4');
    expect(mert4m4, 'mert4-m-4 nem található').toBeDefined();
    expect(new Set(mert4m4!.options.map(normalizePhysicalQuantityOption)).size).toBe(4);
  });
});

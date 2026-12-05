import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { InlineMarkdown, LessonMarkdown } from '@/components/math/admission/lesson/LessonMarkdown';
import { admissionTopics } from '@/components/math/admission/registry';
import { transzformacioTopic } from '@/components/math/admission/topics/08-geometriai-transzformaciok';
import {
  quizTranszformacioEasy,
  quizTranszformacioHard,
  quizTranszformacioMedium,
} from '@/components/math/admission/topics/08-geometriai-transzformaciok/legacyQuizzes';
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
const TOPIC_DIR = resolve(ROOT, 'src/components/math/admission/topics/08-geometriai-transzformaciok');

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
  expectedRequirements: {
    requirements8th: string;
    requirements6th: string;
    requirements9th: string;
  };
  requireMirrorAxis?: boolean;
}

const SUBTOPICS_8_1_TO_8_6: SubtopicSpec[] = [
  {
    number: '8.1',
    folder: '01-tengelyes-tukrozes',
    id: 'a-trans-tengelyes',
    title: 'Tengelyes tükrözés, tengelyes szimmetria',
    shortTitle: 'Tengelyes tükrözés, szimmetria',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'ttuk4-', '6-osztaly': 'ttuk6-', '9-osztaly': 'ttuk8-' },
    expectedRequirements: {
      requirements8th:
        'Tükörkép rajzolása négyzethálón, szimmetrikus alakzatok és betűk felismerése, a szimmetriatengely megkeresése.',
      requirements6th:
        'Tengelyes tükrözés négyzethálón és szerkesztéssel, a tükrözés tulajdonságai (távolságtartás, merőleges a tengelyre), szimmetriatengelyek száma.',
      requirements9th:
        'A tengelyes tükrözés tulajdonságai, tengelyesen szimmetrikus háromszögek és négyszögek, szimmetriatengelyek a sokszögekben, alkalmazás szögszámításban.',
    },
    requireMirrorAxis: true,
  },
  {
    number: '8.2',
    folder: '02-eltolas',
    id: 'a-trans-eltolas',
    title: 'Eltolás',
    shortTitle: 'Eltolás',
    allowedLevels: ['8-osztaly', '6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 3,
    quizPrefixes: { '8-osztaly': 'elt4-', '6-osztaly': 'elt6-', '9-osztaly': 'elt8-' },
    expectedRequirements: {
      requirements8th:
        'Alakzat eltolása négyzethálón („3-mal jobbra, 2-vel fel”), az eltolás leolvasása két alakzatból.',
      requirements6th:
        'Eltolás négyzethálón, az eltolás iránya és nagysága, eltolt alakzat tulajdonságai.',
      requirements9th:
        'Eltolás vektorral, az eltolás tulajdonságai, egymás utáni eltolások, párhuzamos szakaszok.',
    },
  },
  {
    number: '8.3',
    folder: '03-kozeppontos-tukrozes',
    id: 'a-trans-kozeppontos',
    title: 'Középpontos tükrözés, középpontos szimmetria',
    shortTitle: 'Középpontos tükrözés',
    allowedLevels: ['9-osztaly'],
    explicitLevelsField: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'kp8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th: '',
      requirements9th:
        'A középpontos tükrözés szerkesztése és tulajdonságai, középpontosan szimmetrikus alakzatok (paralelogramma, kör), a paralelogramma tulajdonságai ebből.',
    },
  },
  {
    number: '8.4',
    folder: '04-forgatas',
    id: 'a-trans-forgatas',
    title: 'Forgatás',
    shortTitle: 'Forgatás',
    allowedLevels: ['9-osztaly'],
    explicitLevelsField: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'forg8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th: '',
      requirements9th:
        'Forgatás adott pont körül 90°-kal és 180°-kal rácson, a forgatás tulajdonságai, forgásszimmetrikus alakzatok, szögek forgatás után.',
    },
  },
  {
    number: '8.5',
    folder: '05-egybevagosag-nagyitas',
    id: 'a-trans-egybevagóság',
    title: 'Egybevágóság, nagyítás és kicsinyítés',
    shortTitle: 'Egybevágóság, nagyítás',
    allowedLevels: ['6-osztaly', '9-osztaly'],
    explicitLevelsField: ['6-osztaly', '9-osztaly'],
    expectedReadmeCheckmarks: 2,
    quizPrefixes: { '6-osztaly': 'ebn6-', '9-osztaly': 'ebn8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th:
        'Egybevágó alakzatok felismerése, alakzat nagyítása és kicsinyítése négyzethálón, mi változik és mi nem.',
      requirements9th:
        'Az egybevágóság mint transzformációk egymásutánja, nagyítás és kicsinyítés aránya, a hosszak és a terület változása nagyításkor.',
    },
  },
  {
    number: '8.6',
    folder: '06-koordinata-rendszerben',
    id: 'a-trans-koordinata',
    title: 'Transzformációk a koordináta-rendszerben',
    shortTitle: 'Transzformációk koordinátákkal',
    allowedLevels: ['9-osztaly'],
    explicitLevelsField: ['9-osztaly'],
    expectedReadmeCheckmarks: 1,
    quizPrefixes: { '9-osztaly': 'ktr8-' },
    expectedRequirements: {
      requirements8th: '',
      requirements6th: '',
      requirements9th:
        'Tükrözés az x és az y tengelyre, illetve az origóra, eltolás a koordináta-rendszerben, a csúcsok koordinátáinak változása, tükörkép-alakzat rajzolása.',
    },
    requireMirrorAxis: true,
  },
];

const ALLOWED_ARROW_KINDS = new Set(['vector', 'rotation', 'axis']);

const figureModules = import.meta.glob<Record<string, unknown>>(
  '../components/math/admission/topics/08-geometriai-transzformaciok/*/figures.tsx',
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
 *  - Tilos kis (<=24×24) vagy elforgatott <rect> elem (geometriai négyzetekhez <polygon>/<path> kötelező).
 *  - Minden [data-right-angle="mark"] csoportnak tartalmaznia kell ívet (<path d="... A ...">) és középponti pontot (<circle>).
 * Visszaadja a talált [data-right-angle="mark"] jelölések számát.
 */
function assertHungarianRightAnglesInSvgHtml(html: string, context: string): number {
  const rectTags = [...html.matchAll(/<rect\b([^>]*?)\/?>/gi)];
  for (const match of rectTags) {
    const attrs = match[1];
    expect(
      attrs,
      `${context}: elforgatott <rect> tilos a 8. témakör SVG-ábráiban (${match[0]})`,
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

function assertFiguresSourceConforms(source: string, folder: string, requireMirrorAxis: boolean) {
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

  expect(
    stripped,
    `${folder}/figures.tsx: markerStart / marker-start szigorúan tilos a 8. témakörben`,
  ).not.toMatch(/\bmarker(?:Start|-start)\b/);
  expect(
    stripped,
    `${folder}/figures.tsx: markerMid / marker-mid szigorúan tilos a 8. témakörben`,
  ).not.toMatch(/\bmarker(?:Mid|-mid)\b/);
  expect(
    stripped,
    `${folder}/figures.tsx: orient="auto-start-reverse" szigorúan tilos a 8. témakörben`,
  ).not.toMatch(/\borient\s*=\s*["']auto-start-reverse["']/);

  if (requireMirrorAxis) {
    expect(
      stripped,
      `${folder}/figures.tsx: a tükörtengelyekhez kötelező a data-mirror-axis="true" attribútum`,
    ).toMatch(/data-mirror-axis\s*=\s*["']true["']/);
  }
}

/**
 * 8. témakör nyíl- és tükörtengely-szabályok ellenőrzése renderelt SVG HTML-ben:
 *  - Nincs marker-start, marker-mid, orient="auto-start-reverse".
 *  - Minden <marker id="..."> elemre pontosan data-arrow-kind="vector" | "rotation" | "axis" attribútumú <line> vagy <path> hivatkozik marker-end="url(#id)"-vel (nincs árva vagy jelöletlen marker).
 *  - Minden marker-end elem <line> vagy <path>, rendelkezik engedélyezett data-arrow-kind értékkel, és NEM rendelkezik data-mirror-axis="true"-val.
 *  - Minden <line data-arrow-kind="axis"> a pozitív irányba mutat (x2 > x1 vízszintesnél, y2 < y1 függőlegesnél).
 *  - Minden <line data-mirror-axis="true"> nyílmentes (nincs marker-end és nincs data-arrow-kind).
 * Visszaadja a <line data-mirror-axis="true"> elemek számát.
 */
function assertTopic08ArrowAndAxisInSvgHtml(html: string, context: string): { mirrorAxes: number } {
  expect(html, `${context}: marker-start tilos az SVG-ben`).not.toMatch(/\bmarker-start\s*=/i);
  expect(html, `${context}: marker-mid tilos az SVG-ben`).not.toMatch(/\bmarker-mid\s*=/i);
  expect(
    html,
    `${context}: orient="auto-start-reverse" tilos az SVG-ben`,
  ).not.toMatch(/\borient\s*=\s*["']auto-start-reverse["']/i);

  const definedMarkerIds = new Set<string>();
  const markerTags = [...html.matchAll(/<marker\b([^>]*?)\/?>/gi)];
  for (const m of markerTags) {
    const idMatch = m[1].match(/\bid\s*=\s*"([^"]+)"/i);
    expect(idMatch, `${context}: minden <marker> elemnek kötelező id attribútumot adni (${m[0]})`).toBeTruthy();
    definedMarkerIds.add(idMatch![1]);
  }

  const referencedMarkerIds = new Set<string>();
  let mirrorAxes = 0;

  const elementTags = [...html.matchAll(/<([a-zA-Z0-9:-]+)\b([^>]*?)\/?>/g)];
  for (const el of elementTags) {
    const tag = el[1].toLowerCase();
    const attrs = el[2];

    const markerEndMatch = attrs.match(/\bmarker-end\s*=\s*"([^"]+)"/i);
    const arrowKindMatch = attrs.match(/\bdata-arrow-kind\s*=\s*"([^"]+)"/i);
    const isMirrorAxis = /\bdata-mirror-axis\s*=\s*"true"/i.test(attrs);

    if (markerEndMatch) {
      expect(
        tag === 'line' || tag === 'path',
        `${context}: marker-end csak <line> vagy <path> elemen állhat (kapott: <${tag}>)`,
      ).toBe(true);
      expect(
        isMirrorAxis,
        `${context}: tükörtengely (data-mirror-axis="true") NEM viselhet marker-end nyilat (${el[0]})`,
      ).toBe(false);
      expect(
        arrowKindMatch && ALLOWED_ARROW_KINDS.has(arrowKindMatch[1]),
        `${context}: minden marker-end elemen kötelező data-arrow-kind="vector"|"rotation"|"axis" (${el[0]})`,
      ).toBe(true);

      const urlMatch = markerEndMatch[1].match(/^url\(#([^)]+)\)$/);
      expect(
        urlMatch,
        `${context}: érvénytelen marker-end hivatkozás: "${markerEndMatch[1]}"`,
      ).toBeTruthy();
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
        ALLOWED_ARROW_KINDS.has(kind),
        `${context}: érvénytelen data-arrow-kind="${kind}" (csak "vector", "rotation", "axis" engedélyezett)`,
      ).toBe(true);
      expect(
        isMirrorAxis,
        `${context}: tükörtengely (data-mirror-axis="true") nem kaphat data-arrow-kind attribútumot (${el[0]})`,
      ).toBe(false);

      if (tag === 'line' && kind === 'axis') {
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
          `${context}: <line data-arrow-kind="axis"> koordinátái nem érvényes számok (${el[0]})`,
        ).toBe(true);

        const isHorizontal = Math.abs(y2 - y1) < 1;
        const isVertical = Math.abs(x2 - x1) < 1;
        expect(
          isHorizontal || isVertical,
          `${context}: <line data-arrow-kind="axis"> csak vízszintes vagy függőleges lehet (${el[0]})`,
        ).toBe(true);
        if (isHorizontal) {
          expect(x2, `${context}: vízszintes x-tengely nyila pozitív irányba (x2 > x1) mutasson (${el[0]})`).toBeGreaterThan(x1);
        }
        if (isVertical) {
          expect(y2, `${context}: függőleges y-tengely nyila felfelé (y2 < y1) mutasson (${el[0]})`).toBeLessThan(y1);
        }
      }
    }

    if (isMirrorAxis) {
      expect(
        markerEndMatch,
        `${context}: <${tag} data-mirror-axis="true"> elemen nem lehet marker-end (${el[0]})`,
      ).toBeFalsy();
      expect(
        arrowKindMatch,
        `${context}: <${tag} data-mirror-axis="true"> elemen nem lehet data-arrow-kind (${el[0]})`,
      ).toBeFalsy();
      if (tag === 'line') {
        mirrorAxes += 1;
      }
    }
  }

  for (const id of definedMarkerIds) {
    expect(
      referencedMarkerIds.has(id),
      `${context}: a <marker id="${id}"> nincs használva érvényes data-arrow-kind-del ellátott marker-end hivatkozásban`,
    ).toBe(true);
  }

  return { mirrorAxes };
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
  for (const sub of transzformacioTopic.subtopics) {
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

describe('8. Geometriai transzformációk (8.1–8.6) – témakör teljesség és integráció', () => {
  it('mind a 6 altéma aktív, sorrendjük és azonosítóik pontosak (beleértve a-trans-egybevagóság), egyik sem comingSoon', () => {
    expect(transzformacioTopic.id).toBe('a-transzformaciok');
    expect(transzformacioTopic.subtopics).toHaveLength(6);
    expect(transzformacioTopic.subtopics.map((s) => s.id)).toEqual(SUBTOPICS_8_1_TO_8_6.map((s) => s.id));
    expect(transzformacioTopic.subtopics[4].id).toBe('a-trans-egybevagóság');

    for (const sub of transzformacioTopic.subtopics) {
      expect(sub.comingSoon, `${sub.id} még comingSoon!`).not.toBe(true);
      expect(hasContent(sub), `${sub.id} hasContent(sub) === false`).toBe(true);
    }
  });

  it('a README.md és az admissionSearchCatalog.json frissítve van a 8.1–8.6 altémákra', () => {
    const readme = readFileSync(resolve(TOPIC_DIR, 'README.md'), 'utf8');
    expect(readme.toLowerCase(), 'README.md sehol sem tartalmazhat "hamarosan" szöveget').not.toContain('hamarosan');

    for (const spec of SUBTOPICS_8_1_TO_8_6) {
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

    const topic8Catalog = catalog.find((t) => t.id === 'a-transzformaciok');
    expect(topic8Catalog).toBeDefined();
    expect(topic8Catalog!.subtopics).toHaveLength(6);
    expect(topic8Catalog!.subtopics.map((s) => s.id)).toEqual(SUBTOPICS_8_1_TO_8_6.map((s) => s.id));

    for (const spec of SUBTOPICS_8_1_TO_8_6) {
      const entry = topic8Catalog!.subtopics.find((s) => s.id === spec.id);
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

  it('a 8. témakör összesen 330 kvízkérdést tartalmaz (11 × 30), és minden ID egyedi a teljes felvételi rendszerben és a legacyQuizzes.ts-ben is', () => {
    const seenInTopic8 = new Map<string, string>();
    const otherIds = new Map<string, string>();
    const duplicates: string[] = [];

    for (const topic of admissionTopics) {
      if (topic.id === transzformacioTopic.id) continue;
      for (const sub of topic.subtopics) {
        for (const item of collectAllQuestionIdsFromSubtopic(sub)) {
          if (!otherIds.has(item.id)) {
            otherIds.set(item.id, `${topic.id}/${item.source}`);
          }
        }
      }
    }

    for (const [legacyName, legacyList] of [
      ['legacyQuizzes/easy', quizTranszformacioEasy],
      ['legacyQuizzes/medium', quizTranszformacioMedium],
      ['legacyQuizzes/hard', quizTranszformacioHard],
    ] as const) {
      for (const q of legacyList) {
        if (!otherIds.has(q.id)) {
          otherIds.set(q.id, `08-geometriai-transzformaciok/${legacyName}`);
        }
      }
    }

    let totalTopic8Questions = 0;
    for (const sub of transzformacioTopic.subtopics) {
      const ids = collectAllQuestionIdsFromSubtopic(sub);
      totalTopic8Questions += ids.length;
      for (const item of ids) {
        const prevInTopic8 = seenInTopic8.get(item.id);
        if (prevInTopic8) {
          duplicates.push(`${item.id}: ${prevInTopic8} vs ${item.source}`);
        } else {
          seenInTopic8.set(item.id, item.source);
        }
        const collisionInOther = otherIds.get(item.id);
        if (collisionInOther) {
          duplicates.push(`${item.id}: ${item.source} vs ${collisionInOther}`);
        }
      }
    }

    expect(totalTopic8Questions, 'a 8. témakörben pontosan 11 × 30 = 330 kvízkérdésnek kell lennie').toBe(330);
    expect(duplicates, `Ütköző kvíz-azonosítók a 8. témakörben: ${duplicates.join('; ')}`).toEqual([]);
  });
});

describe.each(SUBTOPICS_8_1_TO_8_6)('$number $title ($folder) – elfogadási ellenőrzés', (spec) => {
  const sub = transzformacioTopic.subtopics.find((s) => s.id === spec.id)!;
  const subDir = resolve(TOPIC_DIR, spec.folder);

  it('metaadatok, levels, requirements* és fájlszerkezet pontosak', () => {
    expect(sub, `${spec.id} hiányzik a transzformacioTopic.subtopics tömbből`).toBeDefined();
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
    }
    if (spec.allowedLevels.includes('6-osztaly')) {
      expect(sub.requirements6th.trim().length).toBeGreaterThan(0);
    }
    if (spec.allowedLevels.includes('9-osztaly')) {
      expect(sub.requirements9th.trim().length).toBeGreaterThan(0);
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

  it('figures.tsx >= 4 SVG-komponenst exportál, és minden SVG megfelel a magyar derékszög-, nyíl- és tükörtengely-szabályoknak', () => {
    const modKey = Object.keys(figureModules).find((k) => k.endsWith(`/${spec.folder}/figures.tsx`));
    expect(modKey, `${spec.folder}/figures.tsx nem található a modulok között`).toBeDefined();
    const figMod = figureModules[modKey!];
    const exportedComponents = Object.values(figMod).filter((v) => typeof v === 'function');
    expect(exportedComponents.length, `${spec.folder}/figures.tsx legalább 4 ábrakomponenst exportáljon`).toBeGreaterThanOrEqual(4);

    const figuresSource = readFileSync(resolve(subDir, 'figures.tsx'), 'utf8');
    assertFiguresSourceConforms(figuresSource, spec.folder, Boolean(spec.requireMirrorAxis));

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
    let totalMirrorAxes = 0;

    for (const item of figuresToRender) {
      const html = assertValidSvg(item.node, item.label);
      totalRightAngleMarks += assertHungarianRightAnglesInSvgHtml(html, item.label);
      const { mirrorAxes } = assertTopic08ArrowAndAxisInSvgHtml(html, item.label);
      totalMirrorAxes += mirrorAxes;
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
              const { mirrorAxes } = assertTopic08ArrowAndAxisInSvgHtml(html, label);
              totalMirrorAxes += mirrorAxes;
            }
          });
        }
      }
    }

    expect(
      totalRightAngleMarks,
      `${spec.folder}: a renderelt SVG-ábrákban meg kell jelennie a magyar derékszög-jelölésnek (data-right-angle="mark")`,
    ).toBeGreaterThanOrEqual(1);

    if (spec.requireMirrorAxis) {
      expect(
        totalMirrorAxes,
        `${spec.folder}: a renderelt SVG-ábrákban legalább 1 nyílmentes tükörtengelynek (<line data-mirror-axis="true">) kell lennie`,
      ).toBeGreaterThanOrEqual(1);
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
  'vektor',
  'origó',
  'x-tengely',
  'y-tengely',
  'síknegyed',
  'koordináta',
  'középpontos tükrözés',
  'középpontos szimmetria',
  'forgatásszimmetria',
  'körüljárás',
  'egybevágóság',
  'hasonlóság',
  'pitagorasz',
  'thalész',
  'paralelogramma',
  'rombusz',
  'deltoid',
  'trapéz',
];

const FORBIDDEN_GRADE_6_TERMS = [
  'vektor',
  'origó',
  'x-tengely',
  'y-tengely',
  'síknegyed',
  'középpontos tükrözés',
  'középpontos szimmetria',
  'forgatásszimmetria',
  'hasonlósági arány',
  'pitagorasz',
  'thalész',
];

const FORBIDDEN_TOPIC_8_BOUNDARY_TERMS = [
  'súlyvonal',
  'súlypont',
  'magasságpont',
  'beírt kör',
  'köré írt kör',
  'középvonal',
];

/**
 * Konkrét kvízábra-szivárgás elleni regressziós esetek (mind a 6 altémából).
 */
const QUIZ_FIGURE_NO_LEAKAGE_CASES: { id: string; forbidden: string[]; forbidRightAngleMark?: boolean }[] = [
  // 8.1 Tengelyes tükrözés, tengelyes szimmetria
  { id: 'ttuk4-e-3', forbidden: ['4 tengely', '4 szimmetriatengely', '4'] },
  { id: 'ttuk4-m-2', forbidden: ['8 cm', '8cm'] },
  {
    id: 'ttuk6-e-1',
    forbidden: ['90°', '90', 'Merőleges', 'merőleges', 'derékszög-jelöléssel'],
    forbidRightAngleMark: true,
  },
  { id: 'ttuk6-e-7', forbidden: ['TP távolság', 'TP távolságot'] },
  { id: 'ttuk8-e-3', forbidden: ['2 tengely', '2'] },
  { id: 'ttuk8-m-1', forbidden: ['56°', '56'] },
  // 8.2 Eltolás
  { id: 'elt4-e-3', forbidden: ['4 jobbra', '2 fel', '+4', '+2'] },
  { id: 'elt4-m-4', forbidden: ['90°', '90'] },
  { id: 'elt6-m-1', forbidden: ['90°', '90'] },
  { id: 'elt8-e-3', forbidden: ['-v', '−v'] },
  { id: 'elt8-e-10', forbidden: ['90°', '90'] },
  { id: 'elt8-m-1', forbidden: ['28 cm', '28'] },
  { id: 'elt8-m-3', forbidden: ['v1 + v2', 'v₁ + v₂'] },
  // 8.3 Középpontos tükrözés, középpontos szimmetria
  { id: 'kp8-e-1', forbidden: ['8 cm', '8'] },
  { id: 'kp8-e-7', forbidden: ['55°', '55'] },
  { id: 'kp8-e-9', forbidden: ['110°', '110'] },
  { id: 'kp8-m-2', forbidden: ['20 cm', '20', '12 cm'] },
  { id: 'kp8-m-4', forbidden: ['28 cm', '28'] },
  { id: 'kp8-m-8', forbidden: ['90°', '90'], forbidRightAngleMark: true },
  { id: 'kp8-h-1', forbidden: ['12 cm', '12'] },
  { id: 'kp8-h-5', forbidden: ['71°', '71', '109°'] },
  // 8.4 Forgatás
  { id: 'forg8-e-7', forbidden: ['90°', '90'] },
  { id: 'forg8-e-9', forbidden: ['50°', '50'] },
  { id: 'forg8-m-2', forbidden: ['38°', '38', '52°'] },
  { id: 'forg8-m-3', forbidden: ['72°', '72'] },
  { id: 'forg8-m-5', forbidden: ['58°', '58'] },
  { id: 'forg8-m-7', forbidden: ['45°', '90°'] },
  { id: 'forg8-h-1', forbidden: ['163°', '163', '45°'] },
  { id: 'forg8-h-2', forbidden: ['42°', '42'] },
  { id: 'forg8-h-4', forbidden: ['30°', '120°'] },
  { id: 'forg8-h-5', forbidden: ['90°', '90'] },
  // 8.5 Egybevágóság, nagyítás és kicsinyítés
  { id: 'ebn6-m-1', forbidden: ['6 egység', '6'] },
  { id: 'ebn6-m-4', forbidden: ['18 cm', '18'] },
  { id: 'ebn6-h-5', forbidden: ['150 cm²', '150', '20 cm', '20'] },
  { id: 'ebn8-m-1', forbidden: ['75 cm²', '75'] },
  { id: 'ebn8-m-2', forbidden: ['20 cm', '20'] },
  { id: 'ebn8-h-4', forbidden: ['54 cm²', '54', '72 cm²', '72'] },
  // 8.6 Transzformációk a koordináta-rendszerben
  { id: 'ktr8-e-1', forbidden: ['(2; -3)', '(2; −3)', "P'"] },
  { id: 'ktr8-e-2', forbidden: ['(3; 4)', "P'"] },
  { id: 'ktr8-e-4', forbidden: ['(3; -2)', '(3; −2)', "P'"] },
  { id: 'ktr8-e-5', forbidden: ['(5; -3)', '(5; −3)', '5; -3'] },
  { id: 'ktr8-e-7', forbidden: ['(-1; 3)', '(−1; 3)', "P'"] },
  { id: 'ktr8-m-1', forbidden: ['(5; 3)', "P'"] },
  { id: 'ktr8-m-3', forbidden: ['(-2; 4)', '(−2; 4)'] },
  { id: 'ktr8-m-5', forbidden: ['(3; 2)', "P'"] },
  { id: 'ktr8-m-7', forbidden: ['(2; -5)', '(2; −5)', "P'"] },
  { id: 'ktr8-m-9', forbidden: ['6 területegység', 'T = 6'] },
  { id: 'ktr8-h-1', forbidden: ['(-2; -1)', '(−2; −1)', "P'"] },
  { id: 'ktr8-h-5', forbidden: ['(-2; 1)', '(−2; 1)', "P'"] },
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

describe('8. témakör – regressziós ellenőrzések (évfolyam-elszigetelés, témahatárok és kvízábra-szivárgás)', () => {
  it.each(['a-trans-tengelyes', 'a-trans-eltolas'])(
    '%s (8-osztaly / 4. o.): nem tartalmaz felsőbb osztályos vagy tiltott fogalmakat',
    (subId) => {
      const sub = transzformacioTopic.subtopics.find((s) => s.id === subId)!;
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

  it.each(['a-trans-tengelyes', 'a-trans-eltolas', 'a-trans-egybevagóság'])(
    '%s (6-osztaly / 6. o.): nem tartalmaz 8.-os vagy tiltott fogalmakat',
    (subId) => {
      const sub = transzformacioTopic.subtopics.find((s) => s.id === subId)!;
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

  it.each(SUBTOPICS_8_1_TO_8_6)(
    '$number $id: a teljes altéma betartja a 8. témakör témahatárait (nincs 9. témakör nevezetes vonal)',
    (spec) => {
      const sub = transzformacioTopic.subtopics.find((s) => s.id === spec.id)!;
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

      const violations = findForbiddenTerms(entries, FORBIDDEN_TOPIC_8_BOUNDARY_TERMS);
      expect(violations, `${spec.id} témahatár-sértések: ${violations.join('; ')}`).toEqual([]);
    },
  );

  it('a kvízkérdések SVG-ábrái nem tartalmaznak nyers $-t vagy NaN/undefined értéket, és az ábra nélküli kérdések önállóak', () => {
    const missingFigureRefs: string[] = [];

    for (const sub of transzformacioTopic.subtopics) {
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
    ({ id, forbidden, forbidRightAngleMark }) => {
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
      if (forbidRightAngleMark) {
        expect(
          html,
          `${id}: a renderelt SVG nem rajzolhat derékszög-jelölést (data-right-angle="mark"), ha a kérdés a bezárt szögre kérdez rá`,
        ).not.toContain('data-right-angle="mark"');
      }
    },
  );

  it('a 330 kvízkérdésben nincsenek matematikailag ekvivalens válaszopciók (pl. 1/2 és 0,5)', () => {
    const normOpt = (s: string): string => {
      const stripped = s
        .replace(/\$+/g, '')
        .replace(/\\text\{([^}]*)\}/g, '$1')
        .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')
        .replace(/\{,\}/g, '.')
        .replace(/,/g, '.')
        .replace(/\\;/g, ' ')
        .replace(/\^\\circ/g, '°')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
      const frac = stripped.match(/^(\d+)\s*\/\s*(\d+)$/);
      return frac ? String(Number(frac[1]) / Number(frac[2])) : stripped;
    };

    for (const sub of transzformacioTopic.subtopics) {
      if (!sub.practiceQuiz) continue;
      for (const [level, quiz] of Object.entries(sub.practiceQuiz)) {
        if (!quiz) continue;
        for (const diff of ['easy', 'medium', 'hard'] as const) {
          for (const q of quiz[diff]) {
            const normalized = q.options.map(normOpt);
            expect(
              new Set(normalized).size,
              `${sub.id}/${level}/${q.id}: ekvivalens válaszopciók: ${JSON.stringify(q.options)}`,
            ).toBe(4);
          }
        }
      }
    }
  });

  it.each(['a-trans-tengelyes', 'a-trans-eltolas'])(
    '%s (8-osztaly / 4. o.): nem használ koordinátapár-jelölést ((x; y))',
    (subId) => {
      const sub = transzformacioTopic.subtopics.find((s) => s.id === subId)!;
      const quiz = sub.practiceQuiz?.['8-osztaly'];
      const entries = [
        ...collectVisibleTextForLevel(sub.lesson ?? [], '8-osztaly').map((e) => ({ ...e, label: `theory/${e.label}` })),
        ...collectVisibleTextForLevel(sub.workedExamples ?? [], '8-osztaly').map((e) => ({ ...e, label: `examples/${e.label}` })),
        ...(quiz ? collectQuizTextStrings(quiz, 'quiz/negyedik') : []),
      ];
      const coordHits = entries
        .filter((e) => /\(\s*-?\d+\s*;\s*-?\d+\s*\)/.test(e.text))
        .map((e) => `${e.label}: "${e.text}"`);
      expect(coordHits, `${subId} (8-osztaly) koordinátapár-jelölést tartalmaz: ${coordHits.join('; ')}`).toEqual([]);
    },
  );

  it('matematikai regresszió (8.1 examples.tsx): AB = AD és CB = CD deltoid szimmetriatengelye az AC átló, nem a BD', () => {
    const sub81 = transzformacioTopic.subtopics.find((s) => s.id === 'a-trans-tengelyes')!;
    const kiteExamTask = (sub81.workedExamples ?? []).find(
      (b): b is Extract<LessonBlock, { type: 'exam-task' }> =>
        b.type === 'exam-task' && b.problem.includes('AB = AD = 6'),
    );
    expect(kiteExamTask, '8.1 deltoid exam-task nem található').toBeDefined();
    expect(
      kiteExamTask!.problem,
      '8.1 examples.tsx: AB = AD és CB = CD esetén a szimmetriatengely az AC átló, nem a BD',
    ).not.toContain('$BD$ átlója a szimmetriatengelye');
  });

  it('matematikai regresszió (8.1 ttuk8-h-9): kollineáris A, B, C pontok nem alkothatnak ABC háromszöget', () => {
    const qTtuk8h9 = findQuizQuestionById('ttuk8-h-9');
    expect(qTtuk8h9).toBeDefined();
    expect(
      qTtuk8h9!.question.includes('háromszögben') && qTtuk8h9!.question.includes('egy egyenesen'),
      'ttuk8-h-9: egy egyenesen fekvő A, B, C pontok nem alkothatnak ABC háromszöget',
    ).toBe(false);
  });

  it('matematikai regresszió (8.2 elt8-h-7): szabályos hatszög AB vektoros eltolásakor két közös csúcs (B = A\' és D = E\') és belső átfedés is van', () => {
    const qElt8h7 = findQuizQuestionById('elt8-h-7');
    expect(qElt8h7).toBeDefined();
    const correctText = `${qElt8h7!.options[qElt8h7!.correctAnswer]} ${qElt8h7!.explanation}`;
    expect(
      correctText,
      'elt8-h-7: AB vektorral eltolt szabályos hatszögnek két közös csúcsa van (B = A\' és D = E\') és átfedi az eredetit, nem „csak egyetlen közös csúcsuk” van',
    ).not.toMatch(/csak egyetlen közös csúcsuk/i);
  });

  it('ábra-szivárgás regresszió (8.4 forg8-e-7): a forgatási középpontban nem szerepelhet derékszög-jelölés', () => {
    const qForg8e7 = findQuizQuestionById('forg8-e-7');
    expect(qForg8e7).toBeDefined();
    expect(qForg8e7!.figure).toBeDefined();
    const html = renderToStaticMarkup(qForg8e7!.figure as ReactElement);

    const vbMatch = html.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/i);
    expect(vbMatch, 'forg8-e-7: hiányzó viewBox az SVG-ből').toBeTruthy();
    const centerX = Number.parseFloat(vbMatch![1]) / 2;
    const centerY = Number.parseFloat(vbMatch![2]) / 2;

    const rightAngleGroups = [...html.matchAll(/<g\b[^>]*\bdata-right-angle="mark"[^>]*>([\s\S]*?)<\/g>/gi)];
    for (const group of rightAngleGroups) {
      const cxMatch = group[1].match(/<circle\b[^>]*\bcx="([^"]+)"/i);
      const cyMatch = group[1].match(/<circle\b[^>]*\bcy="([^"]+)"/i);
      expect(cxMatch && cyMatch).toBeTruthy();
      const dotX = Number.parseFloat(cxMatch![1]);
      const dotY = Number.parseFloat(cyMatch![1]);
      expect(
        Math.hypot(dotX - centerX, dotY - centerY),
        `forg8-e-7: a forgatási középpontban (${centerX}, ${centerY}) közelében nem lehet derékszög-jelölés (${dotX}, ${dotY})`,
      ).toBeGreaterThan(25);
    }
  });

  it('matematikai regresszió (8.3 examples.tsx és kp8-h-4): nincs Pitagorasz-lehetetlenség (OA = 5, OB = 5, OA ⊥ OB mellett AB = 7 vagy 8)', () => {
    const sub83 = transzformacioTopic.subtopics.find((s) => s.id === 'a-trans-kozeppontos')!;
    expect(sub83).toBeDefined();
    const qKp8h4 = findQuizQuestionById('kp8-h-4');
    expect(qKp8h4).toBeDefined();

    const textsToCheck: { label: string; text: string }[] = [
      ...collectVisibleTextForLevel(sub83.workedExamples ?? [], '9-osztaly').map((e) => ({
        label: `8.3/examples/${e.label}`,
        text: e.text,
      })),
      {
        label: '8.3/quiz/kp8-h-4',
        text: `${qKp8h4!.question} ${qKp8h4!.options.join(' ')} ${qKp8h4!.explanation}`,
      },
    ];

    for (const entry of textsToCheck) {
      const hasLeg5 = /\bO[AB]\s*=\s*(?:OB\s*=\s*)?5\b/i.test(entry.text);
      const hasPerp = /(?:OA\s*\\perp\s*OB|AOB\s*=\s*90)/i.test(entry.text);
      const hasBadHyp = /\bAB\s*=\s*[78]\b/i.test(entry.text);
      expect(
        hasLeg5 && hasPerp && hasBadHyp,
        `${entry.label}: Pitagorasz-ellentmondás (OA=OB=5 és OA⊥OB mellett AB nem lehet 7 vagy 8)`,
      ).toBe(false);
    }
  });

  it('matematikai regresszió (8.2 elt6-h-10): a téglalap oldalhosszai (3 cm × 4 cm) explicit szerepelnek az 5 cm-es átló mellett', () => {
    const qElt6h10 = findQuizQuestionById('elt6-h-10');
    expect(qElt6h10).toBeDefined();
    expect(
      qElt6h10!.question,
      'elt6-h-10: a téglalap két oldalhosszának (3 cm és 4 cm) szerepelnie kell a kérdésben',
    ).toMatch(/3\\text\{\s*cm\}\s*\\times\s*4\\text\{\s*cm\}/);
  });
});

import { describe, expect, it } from 'vitest';
import { jsPDF } from 'jspdf';
import { PDF_FONT, loadFontData, registerPdfFonts } from '@/lib/vectorPdf/fonts';
import type { Inline as MathInline } from '@/lib/vectorPdf/types';
import type { Figure } from '@/components/math/tools/idokitolto/engine/types';
import { inlineToText } from '@/lib/vectorPdf/inline';
import type { Cmd, Measure } from '@/lib/vectorPdf/types';
import { TASK_TYPES, taskStream } from '@/components/math/tools/idokitolto/engine/catalog';
import { makeRng, nakNek, num } from '@/components/math/tools/idokitolto/engine/util';
import { composeDocument, composeSheet, type SheetConfig } from '@/components/math/tools/idokitolto/render/compose';
import { PAGE_H, PAGE_W } from '@/components/math/tools/idokitolto/render/layout';

/** Betűkészlet nélküli közelítő mérő: a tördelés logikájának teszteléséhez elég. */
const measure: Measure = (text, size, bold) => text.length * size * 0.352778 * (bold ? 0.6 : 0.55);

const config = (over: Partial<SheetConfig> = {}): SheetConfig => ({
  typeIds: TASK_TYPES.slice(0, 6).map((t) => t.id),
  mode: 'auto', counts: {}, grouped: true, seed: 11, withKey: true,
  style: { title: 'Teszt', density: 'normal' },
  ...over,
});

const coords = (c: Cmd): [number, number][] => {
  switch (c.k) {
    case 'text': return [[c.x, c.y]];
    case 'line': return [[c.x1, c.y1], [c.x2, c.y2]];
    case 'rect': return [[c.x, c.y], [c.x + c.w, c.y + c.h]];
    case 'circle': return [[c.cx, c.cy]];
    case 'poly': return c.pts;
  }
};

/** Egyszerű, zárójeles alapműveleti kifejezés kiértékelése a lapon látható alakból. */
function evaluate(expr: string): number {
  const js = expr.replace(/\s(?=\d{3}\b)/g, '').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/,/g, '.');
  if (!/^[\d\s+\-*/().]+$/.test(js)) throw new Error(`nem értékelhető: ${expr}`);
  return Function(`"use strict"; return (${js});`)() as number;
}

describe('időkitöltő – feladattípusok', () => {
  it('az azonosítók egyediek', () => {
    expect(new Set(TASK_TYPES.map((t) => t.id)).size).toBe(TASK_TYPES.length);
  });

  it.each(TASK_TYPES.map((t) => [t.id, t] as const))('%s: szedhető, értelmes feladatokat ad', (_id, type) => {
    const rng = makeRng(123);
    for (let i = 0; i < 300; i++) {
      const task = type.gen(rng);
      const body = inlineToText(task.body);
      const answer = inlineToText(task.answer);
      expect(task.key).toBeTruthy();
      expect(body.length).toBeGreaterThan(2);
      expect(answer.length > 0 || !!task.answerFigure).toBe(true);
      for (const text of [body, answer]) {
        expect(text).not.toMatch(/NaN|undefined|Infinity|null/);
        expect(text).not.toMatch(/-\d/); // kötőjel mínuszjel helyett
        expect(text).not.toMatch(/\d\.\d/); // tizedespont tizedesvessző helyett
      }
    }
  });

  const arithmetic = ['w5-szorzas', 'w5-osztas', 'w5-kerek', 'w5-ketjegyu', 'w5-sorrend', 'w5-ugyesen', 'w5-egesz-osszeadas', 'w5-egesz-kivonas', 'w5-tizedes-osszeadas', 'w5-tizedes-tizzel'];
  it.each(arithmetic)('%s: a megoldókulcs számszakilag helyes', (id) => {
    const type = TASK_TYPES.find((t) => t.id === id)!;
    const rng = makeRng(7);
    for (let i = 0; i < 300; i++) {
      const task = type.gen(rng);
      const expr = inlineToText(task.body).replace(/ = ___$/, '');
      expect(num(evaluate(expr)), expr).toBe(inlineToText(task.answer));
    }
  });

  it('a hiányzó számos alakok behelyettesítve igazak', () => {
    for (const id of ['w5-hianyzo', 'w5-szettagolas', 'w5-felcsereles']) {
      const type = TASK_TYPES.find((t) => t.id === id)!;
      const rng = makeRng(5);
      for (let i = 0; i < 300; i++) {
        const task = type.gen(rng);
        const [left, right] = inlineToText(task.body).replace('___', inlineToText(task.answer)).split(' = ');
        expect(evaluate(left), `${id}: ${left} = ${right}`).toBeCloseTo(evaluate(right), 9);
      }
    }
  });

  it('minden karakter megvan a beágyazott betűkészletben (vagy rajzolt jel)', async () => {
    const doc = new jsPDF({ unit: 'mm' });
    registerPdfFonts(doc, await loadFontData());
    doc.setFont(PDF_FONT, 'normal');
    const metadata = (doc.getFont() as unknown as { metadata: { characterToGlyph: (c: number) => number } }).metadata;
    const figureTexts = (f?: Figure): MathInline[] => {
      if (!f) return [];
      switch (f.kind) {
        case 'numberline': return [...f.labels.map((l) => l.text), f.points.map((p) => p.name)];
        case 'rect': return [f.la, f.lb];
        case 'polygon': return [
          ...(f.sides ?? []).map((x) => x.text), ...(f.angles ?? []).flatMap((x) => (x.text ? [x.text] : [])),
          ...(f.extra ?? []).flatMap((x) => (x.text ? [x.text] : [])), (f.vertices ?? []).map((v) => v.name),
        ];
        case 'circle': return [f.label];
        case 'coords': return [(f.points ?? []).flatMap((p) => (p.name ? [p.name] : [])), (f.lines ?? []).flatMap((l) => (l.name ? [l.name] : []))];
        default: return [];
      }
    };
    const missing = new Set<string>();
    for (const type of TASK_TYPES) {
      const rng = makeRng(31);
      const texts = [type.title, type.instruction ?? '', type.group];
      for (let i = 0; i < 60; i++) {
        const t = type.gen(rng);
        texts.push(...[t.body, t.answer, ...figureTexts(t.figure), ...figureTexts(t.answerFigure)].map(inlineToText));
      }
      for (const ch of texts.join('')) {
        if ('−≈≤≥→√▢_^'.includes(ch)) continue;
        if (!metadata.characterToGlyph(ch.codePointAt(0)!)) missing.add(`${ch} (U+${ch.codePointAt(0)!.toString(16)}) – ${type.id}`);
      }
    }
    expect([...missing]).toEqual([]);
  });

  it('a -nak/-nek rag illeszkedik', () => {
    expect([3, 6, 8, 20, 30, 60, 100].map(nakNek)).toEqual(Array(7).fill('nak'));
    expect([1, 2, 4, 5, 7, 9, 10, 40, 72, 1000].map(nakNek)).toEqual(Array(10).fill('nek'));
  });
});

describe('időkitöltő – feladatsor', () => {
  it('egy lapon nincs ismétlődő feladat, és a seed meghatározza a sort', () => {
    for (const type of TASK_TYPES) {
      const a = taskStream(type, 99).take(40);
      const b = taskStream(type, 99).take(40);
      expect(new Set(a.map((t) => t.key)).size).toBe(a.length);
      expect(a.map((t) => t.key)).toEqual(b.map((t) => t.key));
      expect(taskStream(type, 99).take(5).map((t) => t.key)).toEqual(a.slice(0, 5).map((t) => t.key));
    }
  });

  it('más seed más feladatsort ad', () => {
    const type = TASK_TYPES[0];
    expect(taskStream(type, 1).take(12).map((t) => t.key)).not.toEqual(taskStream(type, 2).take(12).map((t) => t.key));
  });
});

describe('időkitöltő – tördelés', () => {
  it.each(['laza', 'normal', 'suru'] as const)('automatikus módban pontosan egy oldalt tölt meg (%s)', (density) => {
    const sheet = composeSheet(config({ style: { title: 'Teszt', density } }), measure);
    expect(sheet.taskPages).toHaveLength(1);
    expect(sheet.keyPages).toHaveLength(1);
    expect(sheet.total).toBeGreaterThan(30);
    expect(Object.values(sheet.perType).every((n) => n > 0)).toBe(true);
    expect(Object.values(sheet.perType).reduce((a, b) => a + b, 0)).toBe(sheet.total);
  });

  it('ha túl sok típus van egy oldalhoz, mindegyikből ad legalább egy sort', () => {
    const sheet = composeSheet(config({ typeIds: TASK_TYPES.map((t) => t.id) }), measure);
    expect(sheet.taskPages.length).toBeGreaterThan(1);
    expect(Object.values(sheet.perType).every((n) => n > 0)).toBe(true);
    expect(sheet.total).toBeGreaterThanOrEqual(TASK_TYPES.length);
  });

  it('keverve is egy oldal, ugyanannyi típussal', () => {
    const sheet = composeSheet(config({ grouped: false }), measure);
    expect(sheet.taskPages).toHaveLength(1);
    expect(Object.values(sheet.perType).every((n) => n > 0)).toBe(true);
  });

  it('kézi módban a megadott darabszámot adja', () => {
    const ids = ['w5-szorzas', 'w5-tort-osszeadas'];
    const sheet = composeSheet(config({ typeIds: ids, mode: 'manual', counts: { 'w5-szorzas': 5, 'w5-tort-osszeadas': 9 } }), measure);
    expect(sheet.perType).toEqual({ 'w5-szorzas': 5, 'w5-tort-osszeadas': 9 });
  });

  it('automatikus módban a rögzített darabszám marad, a többi típus tölti ki az oldalt', () => {
    const ids = ['w5-szorzas', 'w5-tort-osszeadas', 'w5-sorrend'];
    const sheet = composeSheet(config({ typeIds: ids, counts: { 'w5-tort-osszeadas': 3 } }), measure);
    expect(sheet.taskPages).toHaveLength(1);
    expect(sheet.perType['w5-tort-osszeadas']).toBe(3);
    expect(sheet.perType['w5-szorzas']).toBeGreaterThan(3);
    expect(sheet.perType['w5-sorrend']).toBeGreaterThan(3);
  });

  it('a típusok a megadott sorrendben kerülnek a lapra', () => {
    const ids = ['w5-sorrend', 'w5-szorzas', 'w5-tort-osszeadas'];
    const titles = (order: string[]) => composeSheet(config({ typeIds: order }), measure).blocks.map((b) => b.title);
    const byId = (id: string) => TASK_TYPES.find((t) => t.id === id)!.title;
    expect(titles(ids)).toEqual(ids.map(byId));
    expect(titles([...ids].reverse())).toEqual([...ids].reverse().map(byId));
  });

  it('semmi nem lóg ki a lapról', () => {
    const counts = Object.fromEntries(TASK_TYPES.map((t) => [t.id, 3]));
    const { pages } = composeDocument(config({ typeIds: TASK_TYPES.map((t) => t.id), mode: 'manual', counts }), true, measure);
    expect(pages.length).toBeGreaterThanOrEqual(2);
    for (const page of pages) {
      for (const c of page.cmds) {
        for (const [x, y] of coords(c)) {
          expect(Number.isFinite(x) && Number.isFinite(y)).toBe(true);
          expect(x).toBeGreaterThanOrEqual(0);
          expect(x).toBeLessThanOrEqual(PAGE_W);
          expect(y).toBeGreaterThanOrEqual(0);
          expect(y).toBeLessThanOrEqual(PAGE_H);
        }
      }
    }
  }, 60000);

  it('az A és a B változat ugyanazokat a típusokat más számokkal tartalmazza', () => {
    const { sheets } = composeDocument(config(), true, measure);
    expect(sheets).toHaveLength(2);
    const keys = (i: number) => sheets[i].blocks.flatMap((b) => b.tasks.map((t) => t.key)).join(';');
    expect(keys(0)).not.toBe(keys(1));
    expect(Object.keys(sheets[0].perType)).toEqual(Object.keys(sheets[1].perType));
  });
});

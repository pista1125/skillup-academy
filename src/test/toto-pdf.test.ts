import { beforeAll, describe, expect, it } from 'vitest';
import { createMeasure } from '@/lib/vectorPdf/fonts';
import { inlineToText, layoutInline, wrapInline } from '@/lib/vectorPdf/inline';
import { hasMathMarkup, parseMathText } from '@/lib/vectorPdf/latex';
import type { Cmd, Measure } from '@/lib/vectorPdf/types';
import { buildTotoPages, cornerLetter, solutionChar, type TotoSheet } from '@/components/math/tools/toto/totoPdf';

const txt = (s: string) => inlineToText(parseMathText(s));

describe('LaTeX-szerű jelölés értelmezése', () => {
  it('képletek $…$ között', () => {
    expect(txt('Mennyi $5^2 \\cdot 5^3$?')).toBe('Mennyi 5^2 · 5^3?');
    expect(txt('$\\frac{3}{4} + \\frac{1}{6}$')).toBe('3/4 + 1/6');
    expect(txt('$\\sqrt{144}$')).toBe('√(144)');
    expect(txt('$\\sqrt[3]{-27}$')).toBe('3√(−27)');
    expect(txt('$2x - 5 = -11$')).toBe('2x − 5 = −11');
    expect(txt('$(3^4)^2$')).toBe('(3^4)^2');
    expect(txt('$x^{-2}$')).toBe('x^−2');
  });

  it('jelek és görög betűk', () => {
    expect(txt('$\\alpha + 35^\\circ = 90^\\circ$')).toBe('α + 35° = 90°');
    expect(txt('$x \\ne 0$, $x \\le 0$, $\\pm 3$')).toBe('x ≠ 0, x ≤ 0, ±3');
    expect(txt('$A \\cap B \\subseteq A$')).toBe('A ∩ B ⊆ A');
    expect(txt('$\\text{ha } x > 2$')).toBe('ha x > 2');
    expect(txt('$\\lim_{n \\to \\infty} a_n$')).toBe('lim_n → ∞ a_n');
  });

  it('jelölés nélküli szöveg érintetlen marad', () => {
    expect(parseMathText('Hány éves Kati? 5-ös, x-tengely')).toEqual(['Hány éves Kati? 5-ös, x-tengely']);
    expect(hasMathMarkup('sima szöveg - kötőjellel')).toBe(false);
  });

  it('könnyített mód: ^ és * $ nélkül', () => {
    expect(txt('Mennyi a 2^10 értéke?')).toBe('Mennyi a 2^10 értéke?');
    expect(txt('Mennyi (-2)^3 * 4?')).toBe('Mennyi (−2)^3 · 4?');
    expect(txt('Az x-tengely és 5-ös: 3^2')).toBe('Az x-tengely és 5-ös: 3^2');
  });

  it('a hibás bemenet nem dob kivételt', () => {
    for (const s of ['$\\frac{1}$', '$x^$', '$\\sqrt[$', '{{{', '$}$', '\\', '$\\unknown{x}$', '^^__']) {
      expect(() => parseMathText(s)).not.toThrow();
    }
  });
});

describe('Totó vektoros lap', () => {
  let measure: Measure;
  beforeAll(async () => {
    measure = await createMeasure();
  });

  const item = (q: string, o: string[], c = 0) => ({ question: q, options: o, correctAnswerIndex: c, randomLetters: ['Q', 'R', 'S'] });
  const sheet = (n: number, groupCount: number, word = '', long = false): TotoSheet => ({
    title: 'Hatványozás totó', solutionWord: word, isTopToBottom: true, groupCount,
    questions: Array.from({ length: n }, (_, i) => item(
      long ? `${i + 1}. Egy hosszabb kérdés szövege, amelyben van $\\frac{${i + 1}}{7}$ tört és $x^2$ hatvány is, hogy több sorba kelljen tördelni.` : `Mennyi $${i + 2}^2$?`,
      [`$${(i + 2) ** 2}$`, `$${(i + 2) * 2}$`, long ? 'egy hosszú válasz, ami biztosan két sorba törik a cellában' : `$${i + 4}$`],
      i % 3,
    )),
  });

  const within = (cmds: Cmd[]) => cmds.every((c) => {
    if (c.k === 'text') return c.x >= 0 && c.x <= 210 && c.y >= 0 && c.y <= 297;
    if (c.k === 'line') return Math.min(c.x1, c.x2) >= 0 && Math.max(c.x1, c.x2) <= 210 && Math.max(c.y1, c.y2) <= 297;
    if (c.k === 'rect') return c.x >= 0 && c.x + c.w <= 210 && c.y + c.h <= 297;
    return true;
  });

  it('megfejtés és tippsor', () => {
    const s = sheet(4, 2, 'KATI');
    expect([0, 1, 2, 3].map((i) => solutionChar(s, i)).join('')).toBe('KATI');
    expect([0, 1, 2, 3].map((i) => solutionChar({ ...s, isTopToBottom: false }, i)).join('')).toBe('ITAK');
    expect(cornerLetter(s, 0, 0)).toBe('K');
    expect(cornerLetter(s, 0, 1)).toBe('R');
    const tips = sheet(3, 1);
    expect([0, 1, 2].map((i) => solutionChar(tips, i)).join('')).toBe('12X');
    expect(cornerLetter(tips, 0, 0)).toBe('');
  });

  it('minden csoportszámnál minden kérdés a lapon van, és semmi nem lóg ki', () => {
    for (const g of [1, 2, 3, 4]) {
      for (const n of [1, 7, 13, 15]) {
        const r = buildTotoPages(sheet(n, g, 'A'.repeat(n)), measure);
        expect(r.overflow).toBe(false);
        const nums = r.task.cmds.filter((c): c is Extract<Cmd, { k: 'text' }> => c.k === 'text' && /^\d+\.$/.test(c.s));
        // A kérdésblokkban és a táblázatban is szerepel minden sorszám.
        for (let i = 1; i <= n; i++) expect(nums.filter((c) => c.s === `${i}.`).length).toBe(2);
        expect(within(r.task.cmds)).toBe(true);
        expect(within(r.key.cmds)).toBe(true);
      }
    }
  });

  it('hosszú szöveg: kisebb betűmérettel is egy oldalra fér', () => {
    const r = buildTotoPages(sheet(15, 2, '', true), measure);
    expect(r.overflow).toBe(false);
    expect(r.size).toBeLessThan(11);
    expect(within(r.task.cmds)).toBe(true);
  });

  it('a tördelés nem lépi túl a szélességet (ha nincs túl hosszú szó)', () => {
    const lines = wrapInline(parseMathText('Ez egy hosszú mondat $\\frac{1}{2}$ törttel és még sok-sok szóval a végén is.'), 10, 40, measure);
    expect(lines.length).toBeGreaterThan(1);
    for (const l of lines) expect(l.w).toBeLessThanOrEqual(40.01);
    const one = layoutInline(parseMathText('rövid'), 10, measure);
    expect(wrapInline(['rövid'], 10, 40, measure)[0].w).toBeCloseTo(one.w);
  });
});

import { describe, expect, it } from 'vitest';
import { allPoints, failingClue, huntPoints, huntStream, KINCS_LEVELS, remaining } from '@/components/math/games/kincsvadaszat/engine/clues';

describe('kincsvadászat – generátor', () => {
  it('minden szinten: a nyomok igazak a kincsre, és együtt pontosan egy pontot jelölnek ki', () => {
    for (const level of KINCS_LEVELS) {
      const next = huntStream(42 + level, level);
      for (let i = 0; i < 150; i++) {
        const h = next();
        const all = allPoints(h.range);
        expect(Math.abs(h.treasure.x)).toBeLessThanOrEqual(h.range);
        for (const c of h.clues) expect(c.test(h.treasure.x, h.treasure.y), `${level}: ${c.text}`).toBe(true);
        const left = remaining(all, h.clues);
        expect(left, `${level}: ${h.clues.map((c) => c.text).join(' / ')}`).toEqual([h.treasure]);
        expect(h.clues.length).toBeGreaterThanOrEqual(level >= 6 ? 3 : 2);
        expect(h.clues.length).toBeLessThanOrEqual(6);
        // minden nyom szűkít (az előzőekhez képest)
        let prev = all.length;
        for (let k = 1; k <= h.clues.length; k++) {
          const now = remaining(all, h.clues.slice(0, k)).length;
          expect(now).toBeLessThan(prev);
          prev = now;
        }
        // „egy pontot kijelölő” nyom csak az utolsó lehet
        expect(h.clues.slice(0, -1).some((c) => c.pin)).toBe(false);
      }
    }
  });
  it('a tartalék (beégetett) feladvány ritka, a nyomok változatosak', () => {
    for (const level of KINCS_LEVELS) {
      const next = huntStream(777 + level, level);
      const hunts = Array.from({ length: 200 }, () => next());
      const fallback = hunts.filter((h) => h.treasure.x === 2 && h.treasure.y === 3 && h.clues.map((c) => c.id).join() === 'quad,eqx,eqy').length;
      expect(fallback, `szint ${level}`).toBeLessThanOrEqual(4);
      const kinds = new Set(hunts.flatMap((h) => h.clues.map((c) => c.id.replace(/-?\d.*$/, ''))));
      expect(kinds.size, `szint ${level}: ${[...kinds].join(',')}`).toBeGreaterThanOrEqual(6);
    }
  });
  it('determinisztikus', () => {
    const a = huntStream(5, 7)();
    const b = huntStream(5, 7)();
    expect(a.treasure).toEqual(b.treasure);
    expect(a.clues.map((c) => c.text)).toEqual(b.clues.map((c) => c.text));
  });
  it('magyar jelölés a nyomokban: pontosvessző, „−” jel', () => {
    const texts = Array.from({ length: 40 }, (_, i) => huntStream(i, 9)().clues.map((c) => c.text).join(' ')).join(' ');
    expect(texts).not.toMatch(/\(\s*-?\d+\s*,/); // nincs „(2, 3)”
    expect(texts).not.toMatch(/(^|[^\w])-\d/); // nincs kötőjeles negatív
    expect(texts).not.toMatch(/a I\./); // „az I. síknegyed”
  });
});

describe('kincsvadászat – pontozás', () => {
  it('kevesebb nyom → több pont, rossz tipp és segítség levon', () => {
    expect(huntPoints(1, 0, false)).toBe(10);
    expect(huntPoints(3, 0, false)).toBe(6);
    expect(huntPoints(6, 0, false)).toBe(2);
    expect(huntPoints(2, 1, false)).toBe(5);
    expect(huntPoints(2, 0, true)).toBe(6);
    expect(huntPoints(5, 3, true)).toBe(0);
  });
  it('a rossz tipphez megmondja, melyik nyom nem teljesül', () => {
    const h = huntStream(3, 5)();
    const wrong = allPoints(h.range).find((p) => !h.clues.every((c) => c.test(p.x, p.y)))!;
    expect(failingClue(h.clues, wrong)).not.toBeNull();
    expect(failingClue(h.clues, h.treasure)).toBeNull();
  });
});

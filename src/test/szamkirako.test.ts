import { describe, expect, it } from 'vitest';
import { canAppend, frac, fracEq, parseTokens, type Token } from '@/components/math/games/szamkirako/engine/expr';
import { solveAll, solutionsFor } from '@/components/math/games/szamkirako/engine/solver';
import { KIRAKO_LEVELS, LEVEL_BY_N, makePuzzle, nearPoints, puzzleStream } from '@/components/math/games/szamkirako/engine/puzzles';
import { createRng } from '@/components/math/games/villamszamolas/engine/rng';

const cards = [frac(8), frac(3), frac(7), frac(2)];
const c = (i: number): Token => ({ t: 'card', i });
const o = (op: '+' | '-' | '*' | '/'): Token => ({ t: 'op', op });

describe('számkirakó – kifejezés', () => {
  it('műveleti sorrend és zárójel: (8 − 3) · 7 + 2 = 37', () => {
    const r = parseTokens([{ t: '(' }, c(0), o('-'), c(1), { t: ')' }, o('*'), c(2), o('+'), c(3)], cards);
    expect(r.ok && r.node.value).toEqual(frac(37));
    expect(r.ok && r.node.text).toBe('(8 − 3) · 7 + 2');
  });
  it('8 − 3 · 2 = 2 (szorzás előbb)', () => {
    const r = parseTokens([c(0), o('-'), c(1), o('*'), c(3)], cards);
    expect(r.ok && r.node.value).toEqual(frac(2));
  });
  it('a cserélhető tagok sorrendje nem számít külön megoldásnak, a zárójelezés igen', () => {
    const a = parseTokens([c(0), o('+'), c(1)], cards);
    const b = parseTokens([c(1), o('+'), c(0)], cards);
    expect(a.ok && b.ok && a.node.canon === b.node.canon).toBe(true);
    const d = parseTokens([c(0), o('-'), c(1), o('-'), c(3)], cards);
    const e = parseTokens([c(0), o('-'), { t: '(' }, c(1), o('-'), c(3), { t: ')' }], cards);
    expect(d.ok && e.ok && d.node.canon !== e.node.canon).toBe(true);
  });
  it('nem teljes kifejezés és a gombok tiltása', () => {
    expect(parseTokens([c(0), o('+')], cards)).toEqual({ ok: false, reason: 'incomplete' });
    expect(canAppend([c(0)], c(1))).toBe(false); // két kártya egymás után
    expect(canAppend([c(0), o('+')], c(0))).toBe(false); // ugyanaz a kártya kétszer
    expect(canAppend([c(0)], { t: ')' })).toBe(false);
  });
  it('pontos törtszámolás: 1/3 · 3 = 1', () => {
    const r = parseTokens([c(0), o('*'), c(1)], [frac(1, 3), frac(3)]);
    expect(r.ok && fracEq(r.node.value, frac(1))).toBe(true);
  });
});

describe('számkirakó – megoldó', () => {
  it('a 8, 3, 7, 2 kártyákból a 37 kirakható, és a megoldások mind helyesek', () => {
    const reach = solveAll(cards, LEVEL_BY_N[5]);
    const sols = solutionsFor(reach, frac(37));
    expect(sols.length).toBeGreaterThan(0);
    const mine = parseTokens([{ t: '(' }, c(0), o('-'), c(1), { t: ')' }, o('*'), c(2), o('+'), c(3)], cards);
    expect(mine.ok && reach.get('37/1')!.solutions.has(mine.node.canon)).toBe(true);
    // minden felsorolt megoldás valóban 37 (a szöveget visszaszámolva)
    for (const s of sols) {
      const js = s.replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/');
      expect(Function(`return (${js})`)()).toBeCloseTo(37);
    }
  });
  it('alsó tagozat: nincs negatív és nem egész részeredmény', () => {
    const reach = solveAll([frac(2), frac(7)], LEVEL_BY_N[4]);
    expect(reach.has('-5/1')).toBe(false);
    expect(reach.has('2/7')).toBe(false);
  });
});

describe('számkirakó – feladványok', () => {
  it('minden szinten megoldható feladványt ad, a cél nem egyezik egy kártyával', () => {
    for (const level of KIRAKO_LEVELS) {
      const next = puzzleStream(1000 + level, level);
      for (let i = 0; i < 6; i++) {
        const p = next();
        expect(p.solutions.length, `szint ${level}`).toBeGreaterThan(0);
        expect(p.cards.some((x) => fracEq(x, p.target))).toBe(false);
        expect(p.cards.length).toBe(level === 6 ? 5 : level === 2 ? 3 : 4);
      }
    }
  }, 30000);
  it('determinisztikus: ugyanaz a seed ugyanazt a feladványt adja', () => {
    expect(makePuzzle(createRng(7), 5)).toEqual(makePuzzle(createRng(7), 5));
  });
  it('részpont a legközelebbi értékért', () => {
    expect(nearPoints(40, frac(41))).toBe(5);
    expect(nearPoints(38, frac(41))).toBe(3);
    expect(nearPoints(10, frac(41))).toBe(0);
    expect(nearPoints(null, frac(41))).toBe(0);
  });
});

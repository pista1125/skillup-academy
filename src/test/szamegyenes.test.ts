import { describe, expect, it } from 'vitest';
import { fmtNum, isGood, itemStream, parseNumberInput, pointsFor, posOf, relError, SZE_LEVELS } from '@/components/math/games/szamegyenes/engine/items';

describe('számegyenes – feladatok', () => {
  it('minden szinten a szám a szakaszon belül van, a szakasz nem üres', () => {
    for (const level of SZE_LEVELS) {
      const next = itemStream(500 + level, level);
      for (let i = 0; i < 200; i++) {
        const it = next();
        expect(it.max, `szint ${level}`).toBeGreaterThan(it.min);
        const p = posOf(it, it.value);
        expect(p, `${level}: ${it.label} [${it.minLabel}; ${it.maxLabel}]`).toBeGreaterThanOrEqual(0);
        expect(p).toBeLessThanOrEqual(1);
        expect(it.label.length).toBeGreaterThan(0);
        // a törtek egyszerűsítve jelennek meg
        for (const m of it.label.matchAll(/(\d+)\/(\d+)/g)) {
          const g = (a: number, b: number): number => (b ? g(b, a % b) : a);
          expect(g(Number(m[1]), Number(m[2])), `${level}: ${it.label}`).toBe(1);
        }
      }
    }
  });
  it('közös tippelésnél csak elhelyezős feladat van', () => {
    const next = itemStream(3, 6, true);
    for (let i = 0; i < 50; i++) expect(next().kind).toBe('place');
  });
  it('determinisztikus', () => {
    const a = itemStream(9, 5);
    const b = itemStream(9, 5);
    for (let i = 0; i < 10; i++) expect(a()).toEqual(b());
  });
});

describe('számegyenes – pontozás és beírás', () => {
  it('1%-on belül 10 pont, 15%-nál 0, közte csökken', () => {
    expect(pointsFor(0)).toBe(10);
    expect(pointsFor(0.01)).toBe(10);
    expect(pointsFor(0.08)).toBe(5);
    expect(pointsFor(0.15)).toBe(0);
    expect(pointsFor(0.5)).toBe(0);
    expect(isGood(0.03)).toBe(true);
    expect(isGood(0.031)).toBe(false);
  });
  it('a hiba a szakasz hosszához mért', () => {
    const item = { kind: 'place' as const, value: 50, label: '50', min: 0, max: 100, minLabel: '0', maxLabel: '100', ticks: 10, labelTicks: true };
    expect(relError(item, 55)).toBeCloseTo(0.05);
  });
  it('beírt számok: tizedesvessző, negatív, tört, vegyes szám', () => {
    expect(parseNumberInput('2,5')).toBe(2.5);
    expect(parseNumberInput('−2.5')).toBe(-2.5);
    expect(parseNumberInput('3/4')).toBe(0.75);
    expect(parseNumberInput('-1 1/2')).toBe(-1.5);
    expect(parseNumberInput('1 000')).toBe(1000);
    expect(parseNumberInput('abc')).toBeNull();
    expect(parseNumberInput('1/0')).toBeNull();
  });
  it('magyar számformátum', () => {
    expect(fmtNum(-2.5)).toBe('−2,5');
    expect(fmtNum(12500)).toBe('12 500');
    expect(fmtNum(0.1 + 0.2)).toBe('0,3');
  });
});
